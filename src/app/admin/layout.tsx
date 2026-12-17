import type { Metadata, Viewport } from "next";

export const metadata: Metadata = {
  title: { default: "Bambaşka Panel", template: "%s | Bambaşka Panel" },
  description: "Bambaşka Waffle yönetim paneli.",
  manifest: "/panel/manifest.webmanifest",
  robots: { index: false, follow: false },
  appleWebApp: { capable: true, title: "Bambaşka", statusBarStyle: "default" },
  icons: {
    icon: [
      { url: "/panel/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/panel/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/panel/apple-touch-icon.png", sizes: "180x180" }],
  },
  openGraph: null,
};

export const viewport: Viewport = {
  themeColor: "#002c07",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-dvh flex-1 flex-col bg-cream-100 text-ink-900">
      {children}
    </div>
  );
}
