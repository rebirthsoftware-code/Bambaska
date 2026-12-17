import type { Metadata, Viewport } from "next";
import { Birthstone, Manrope, Playfair_Display } from "next/font/google";
import { site } from "@/data/site";
import { SITE_URL } from "@/lib/config";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin", "latin-ext"],
  variable: "--font-playfair",
  style: ["normal", "italic"],
  display: "swap",
});

const birthstone = Birthstone({
  subsets: ["latin", "latin-ext"],
  weight: "400",
  variable: "--font-birthstone",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin", "latin-ext"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Bambaşka Waffle | Sen Başkasın",
    template: "%s | Bambaşka Waffle",
  },
  description: site.description,
  keywords: [
    "waffle",
    "Karabük",
    "tatlı",
    "cheesecake",
    "profiterol",
    "franchise",
    "Bambaşka Waffle",
  ],
  openGraph: {
    type: "website",
    locale: "tr_TR",
    siteName: site.name,
    title: "Bambaşka Waffle | Sen Başkasın",
    description: site.description,
    images: [
      {
        url: "/images/hero/magnolia.webp",
        width: 1600,
        height: 1600,
        alt: "Bambaşka Waffle",
      },
    ],
  },
};

export const viewport: Viewport = {
  themeColor: "#002c07",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="tr"
      className={`${playfair.variable} ${manrope.variable} ${birthstone.variable} h-full`}
    >
      <head>
        {/* Marks that JS is running so scroll-reveal styles never hide content without it. */}
        <script
          dangerouslySetInnerHTML={{
            __html: "document.documentElement.classList.add('js')",
          }}
        />
      </head>
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}
