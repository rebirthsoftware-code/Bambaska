"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import {
  ImageIcon,
  InboxIcon,
  StoreIcon,
  TagIcon,
  TextIcon,
} from "@/components/icons";
import { captureInstallPrompt } from "./install";
import { unsaved } from "./ui";

const tabs = [
  { href: "/admin", label: "Menü", icon: TagIcon },
  { href: "/admin/metinler", label: "Metinler", icon: TextIcon },
  { href: "/admin/gorseller", label: "Görseller", icon: ImageIcon },
  { href: "/admin/basvurular", label: "Başvurular", icon: InboxIcon },
  { href: "/admin/bilgiler", label: "Bilgiler", icon: StoreIcon },
];

/** Bottom tab bar, the way a phone app has one. `newApplications` puts a count on its tab. */
export function PanelNav({
  newApplications = 0,
}: {
  newApplications?: number;
}) {
  const pathname = usePathname();
  useEffect(captureInstallPrompt, []);

  return (
    <nav
      aria-label="Panel"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-forest-800/10 bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur"
    >
      <ul className="mx-auto flex max-w-xl">
        {tabs.map((tab) => {
          const active = pathname === tab.href;
          return (
            <li key={tab.href} className="flex-1">
              <Link
                href={tab.href}
                aria-current={active ? "page" : undefined}
                onClick={(e) => {
                  if (
                    !active &&
                    unsaved.current &&
                    !window.confirm(
                      "Kaydedilmemiş değişiklikler var. Yine de çıkılsın mı?",
                    )
                  )
                    e.preventDefault();
                }}
                className={`flex h-[4.25rem] flex-col items-center justify-center gap-1 text-[11px] font-bold transition-colors ${
                  active ? "text-forest-800" : "text-ink-500"
                }`}
              >
                <span
                  className={`relative flex h-8 w-14 items-center justify-center rounded-full transition-colors ${
                    active ? "bg-honey-200" : ""
                  }`}
                >
                  <tab.icon className="h-5 w-5" />
                  {tab.href === "/admin/basvurular" && newApplications > 0 && (
                    <span className="absolute -top-0.5 right-1.5 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-berry-500 px-1 text-[11px] font-bold leading-none tabular-nums text-white">
                      {newApplications > 99 ? "99+" : newApplications}
                      <span className="sr-only"> yeni başvuru</span>
                    </span>
                  )}
                </span>
                {tab.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
