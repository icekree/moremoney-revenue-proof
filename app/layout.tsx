import type { Metadata } from "next";
import { DM_Mono, Manrope } from "next/font/google";
import "./globals.css";

const sans = Manrope({
  variable: "--font-sans",
  subsets: ["latin"],
});

const mono = DM_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
});

export const metadata: Metadata = {
  title: "MoreMoney — Revenue Proof OS",
  description:
    "An audit-first operating system for autonomous revenue experiments.",
  metadataBase: new URL("https://moremoney-revenue-proof.kreejin.chatgpt.site"),
  openGraph: {
    title: "MoreMoney — Revenue Proof OS",
    description:
      "Autonomous revenue experiments with audit-grade financial truth and safe external actions.",
    type: "website",
    images: ["/og.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "MoreMoney — Revenue Proof OS",
    description:
      "Autonomous revenue experiments with audit-grade financial truth.",
    images: ["/og.png"],
  },
  icons: {
    icon: "/favicon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${sans.variable} ${mono.variable}`}>{children}</body>
    </html>
  );
}
