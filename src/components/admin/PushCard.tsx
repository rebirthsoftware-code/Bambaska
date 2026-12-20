"use client";

import { useEffect, useState, useTransition } from "react";
import {
  removePushTarget,
  savePushTarget,
  sendTestPush,
} from "@/app/admin/inbox-actions";
import { BellIcon } from "@/components/icons";
import { cardCls, ghostBtn } from "./ui";

type State =
  | "checking"
  | "unsupported" // this browser cannot receive notifications at all
  | "needs-install" // iPhone and iPad only notify apps on the home screen
  | "blocked" // permission was refused in the phone's settings
  | "off"
  | "on";

const SW_URL = "/panel-sw.js";
const SW_SCOPE = "/admin";

const keyBytes = (base64url: string) =>
  Uint8Array.from(atob(base64url.replace(/-/g, "+").replace(/_/g, "/")), (c) =>
    c.charCodeAt(0),
  );

const sameKey = (a: ArrayBuffer | null, b: Uint8Array) => {
  if (!a) return false;
  const x = new Uint8Array(a);
  return x.length === b.length && x.every((value, i) => value === b[i]);
};

const supported = () =>
  "serviceWorker" in navigator &&
  "PushManager" in window &&
  "Notification" in window;

const isAppleMobile = () =>
  /iPad|iPhone|iPod/.test(navigator.userAgent) ||
  (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);

const subscribe = (registration: ServiceWorkerRegistration, key: Uint8Array) =>
  registration.pushManager.subscribe({
    userVisibleOnly: true,
    applicationServerKey: key as BufferSource,
  });

/** Turns notifications for new applications on or off for the device in hand. */
export function PushCard({ publicKey }: { publicKey: string }) {
  const [state, setState] = useState<State>("checking");
  const [note, setNote] = useState<{ ok: boolean; text: string } | null>(null);
  const [pending, start] = useTransition();

  // Where does this device stand? Also repairs a subscription made under an
  // older signing key, and makes sure the server still knows this device.
  useEffect(() => {
    let cancelled = false;
    (async () => {
      if (!supported())
        return isAppleMobile() ? "needs-install" : "unsupported";
      if (Notification.permission === "denied") return "blocked";
      const registration =
        await navigator.serviceWorker.getRegistration(SW_SCOPE);
      let current = await registration?.pushManager.getSubscription();
      if (!registration || !current) return "off";
      const key = keyBytes(publicKey);
      if (!sameKey(current.options.applicationServerKey, key)) {
        await removePushTarget(current.endpoint);
        await current.unsubscribe();
        current = await subscribe(registration, key);
      }
      await savePushTarget(current.toJSON());
      return "on";
    })()
      .catch(() => "off" as const)
      .then((next) => {
        if (!cancelled) setState(next);
      });
    return () => {
      cancelled = true;
    };
  }, [publicKey]);

  const enable = () =>
    start(async () => {
      setNote(null);
      try {
        // Asked from the tap itself: phones only show the question then.
        const permission = await Notification.requestPermission();
        if (permission !== "granted") {
          setState(permission === "denied" ? "blocked" : "off");
          return;
        }
        const registration = await navigator.serviceWorker.register(SW_URL, {
          scope: SW_SCOPE,
        });
        await navigator.serviceWorker.ready;
        const current =
          (await registration.pushManager.getSubscription()) ??
          (await subscribe(registration, keyBytes(publicKey)));
        const saved = await savePushTarget(current.toJSON());
        if (!saved.ok) {
          await current.unsubscribe();
          setNote({ ok: false, text: saved.error });
          return;
        }
        setState("on");
        setNote({ ok: true, text: "Bu cihazda bildirimler açıldı." });
      } catch {
        setNote({
          ok: false,
          text: "Bildirimler açılamadı. İnternetinizi kontrol edip tekrar deneyin.",
        });
      }
    });

  const current = async () =>
    (await navigator.serviceWorker.getRegistration(SW_SCOPE))?.pushManager
      .getSubscription()
      .catch(() => null) ?? null;

  const disable = () =>
    start(async () => {
      setNote(null);
      const subscription = await current();
      if (subscription) {
        await removePushTarget(subscription.endpoint).catch(() => null);
        await subscription.unsubscribe().catch(() => null);
      }
      setState("off");
    });

  const test = () =>
    start(async () => {
      setNote(null);
      const subscription = await current();
      if (!subscription) {
        setState("off");
        return;
      }
      const result = await sendTestPush(subscription.toJSON()).catch(
        () => null,
      );
      setNote(
        result?.ok
          ? { ok: true, text: "Deneme bildirimi gönderildi." }
          : {
              ok: false,
              text:
                result?.error ?? "Gönderilemedi. Bağlantınızı kontrol edin.",
            },
      );
    });

  const primaryBtn =
    "min-h-12 w-full rounded-xl bg-forest-800 px-5 text-sm font-bold text-gold-300 transition-colors hover:bg-forest-700 disabled:opacity-60";

  return (
    <section className={`${cardCls} p-4`}>
      <div className="flex items-start gap-3">
        <span
          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${
            state === "on"
              ? "bg-forest-800 text-gold-300"
              : "bg-cream-200 text-forest-800"
          }`}
        >
          <BellIcon className="h-5 w-5" />
        </span>
        <div className="min-w-0">
          <h2 className="font-display text-xl text-forest-800">Bildirimler</h2>
          <p className="mt-0.5 text-[15px] leading-relaxed text-ink-700">
            {state === "on"
              ? "Bu cihazda açık. Yeni başvuru geldiğinde bildirim alırsınız."
              : state === "blocked"
                ? "Bu cihazda bildirim izni kapalı. Telefonun ayarlarından bu uygulamanın bildirimlerine izin verin, sonra sayfayı yenileyin."
                : state === "needs-install"
                  ? "iPhone'da bildirim için paneli önce ana ekrana ekleyin (Bilgiler sekmesinde anlatılıyor), sonra oradan açıp bu ekrana gelin."
                  : state === "unsupported"
                    ? "Bu tarayıcı bildirimleri desteklemiyor. Chrome ya da Safari ile deneyin."
                    : "Yeni başvuru geldiğinde bu cihaza bildirim gelsin."}
          </p>
        </div>
      </div>

      {state === "off" && (
        <button
          type="button"
          onClick={enable}
          disabled={pending}
          className={`${primaryBtn} mt-4`}
        >
          {pending ? "Açılıyor…" : "Bu cihazda bildirimleri aç"}
        </button>
      )}
      {state === "on" && (
        <div className="mt-4 flex gap-2">
          <button
            type="button"
            onClick={test}
            disabled={pending}
            className={`${ghostBtn} flex-1`}
          >
            Deneme bildirimi gönder
          </button>
          <button
            type="button"
            onClick={disable}
            disabled={pending}
            className={ghostBtn}
          >
            Kapat
          </button>
        </div>
      )}
      {note && (
        <p
          role="status"
          className={`mt-3 text-sm font-medium ${note.ok ? "text-forest-800" : "text-berry-500"}`}
        >
          {note.text}
        </p>
      )}
    </section>
  );
}
