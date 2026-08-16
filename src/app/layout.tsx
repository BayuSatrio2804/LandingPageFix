import type { Metadata } from "next";
import localFont from "next/font/local";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { CustomCursor } from "@/components/motion/CustomCursor";
import "./globals.css";

const extended = localFont({
  src: [
    {
      path: "../../public/fonts/gt-america-extended-medium.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "../../public/fonts/gt-america-extended-bold.woff2",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-extended",
  display: "swap",
});

const expanded = localFont({
  src: "../../public/fonts/gt-america-expanded-medium.woff2",
  weight: "500",
  style: "normal",
  variable: "--font-expanded",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://dutabahari-menara-line.example"),
  title: {
    default: "PT Dutabahari Menara Line",
    template: "%s — PT Dutabahari Menara Line",
  },
  description:
    "PT Dutabahari Menara Line — transportasi laut untuk distribusi oil & fuel dan perjalanan Ro-Ro yang aman dan terhubung, beroperasi dari Banjarmasin sejak 1985.",
  icons: {
    // TODO: ganti dengan favicon resmi DML begitu brand kit tersedia
    icon: "/seo/favicon-32.png",
    apple: "/seo/apple-touch-icon.png",
  },
  openGraph: {
    title: "PT Dutabahari Menara Line",
    description:
      "Transportasi laut untuk distribusi oil & fuel dan perjalanan Ro-Ro yang aman dan terhubung.",
    // TODO: ganti dengan OG image art-directed resmi (DESIGN.md §22)
    images: ["/assets/dml/hero-bisnis-kami.webp"],
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      className={`${extended.variable} ${expanded.variable}`}
    >
      <body>
        <CustomCursor />
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
