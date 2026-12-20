"use server";

import { cities } from "@/data/cities";
import { receiveApplication } from "@/lib/applications";

export type FranchiseState = {
  status: "idle" | "success" | "error";
  message?: string;
  errors?: Partial<Record<FieldName, string>>;
};

type FieldName =
  | "name"
  | "phone"
  | "city"
  | "email"
  | "outdoorArea"
  | "indoorArea"
  | "message"
  | "kvkk";

const cityList: readonly string[] = cities;

function text(fd: FormData, key: string) {
  return String(fd.get(key) ?? "").trim();
}

export async function submitFranchise(
  _prev: FranchiseState,
  formData: FormData,
): Promise<FranchiseState> {
  // Honeypot: real users never fill this hidden field.
  if (text(formData, "website"))
    return { status: "success", message: "Başvurunuz alındı." };

  const data = {
    name: text(formData, "name"),
    phone: text(formData, "phone"),
    city: text(formData, "city"),
    email: text(formData, "email"),
    outdoorArea: text(formData, "outdoorArea"),
    indoorArea: text(formData, "indoorArea"),
    message: text(formData, "message"),
    kvkk: formData.get("kvkk") === "on",
  };

  const errors: FranchiseState["errors"] = {};
  if (data.name.length < 3) errors.name = "Lütfen adınızı ve soyadınızı girin.";
  if (!/^\+?[0-9\s()-]{10,}$/.test(data.phone))
    errors.phone = "Geçerli bir telefon numarası girin.";
  if (!cityList.includes(data.city)) errors.city = "Lütfen bir şehir seçin.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email))
    errors.email = "Geçerli bir e-posta adresi girin.";
  if (!/^\d{1,5}$/.test(data.outdoorArea))
    errors.outdoorArea = "Dış alanı m² olarak sayı girin.";
  if (!/^\d{1,5}$/.test(data.indoorArea))
    errors.indoorArea = "İç alanı m² olarak sayı girin.";
  if (data.message.length > 2000)
    errors.message = "Mesaj en fazla 2000 karakter olabilir.";
  if (!data.kvkk)
    errors.kvkk = "Devam etmek için aydınlatma metnini kabul etmelisiniz.";

  if (Object.keys(errors).length > 0) {
    return {
      status: "error",
      message: "Lütfen işaretli alanları kontrol edin.",
      errors,
    };
  }

  const failed: FranchiseState = {
    status: "error",
    message:
      "Başvurunuz şu anda iletilemedi. Lütfen daha sonra tekrar deneyin veya bizi arayın.",
  };

  // The panel is where applications go: kept there and announced on the owner's phone.
  let kept = false;
  try {
    kept = await receiveApplication({
      name: data.name,
      phone: data.phone,
      city: data.city,
      email: data.email,
      indoorArea: data.indoorArea,
      outdoorArea: data.outdoorArea,
      message: data.message,
    });
  } catch (err) {
    console.error("[franchise] keeping the application failed", err);
  }

  // Optional second destination, for anyone who also wants them in a sheet or a mailbox.
  const webhook = process.env.FRANCHISE_WEBHOOK_URL;
  if (webhook) {
    try {
      const res = await fetch(webhook, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          ...data,
          submittedAt: new Date().toISOString(),
          source: "bambaskawaffle.com",
        }),
      });
      if (!res.ok) throw new Error(`Webhook responded ${res.status}`);
      kept = true;
    } catch (err) {
      console.error("[franchise] webhook delivery failed", err);
    }
  }

  // Never tell an applicant it arrived when it reached nobody.
  if (!kept) return failed;

  return {
    status: "success",
    message:
      "Başvurunuz bize ulaştı. En kısa sürede sizinle iletişime geçeceğiz.",
  };
}
