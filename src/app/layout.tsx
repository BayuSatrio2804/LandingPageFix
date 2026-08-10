import type { Metadata } from "next";
import localFont from "next/font/local";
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
  metadataBase: new URL("https://jeskojets.com"),
  title: "Jesko Jets",
  description:
    "Private aviation with worldwide reach, tailored around your comfort, privacy, and schedule.",
  icons: {
    icon: "/seo/favicon-32.png",
    apple: "/seo/apple-touch-icon.png",
  },
  openGraph: {
    title: "Jesko Jets",
    description:
      "Private aviation with worldwide reach, tailored around your comfort, privacy, and schedule.",
    images: ["/seo/open-graph.avif"],
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${extended.variable} ${expanded.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
