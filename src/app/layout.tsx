import type { Metadata } from "next";
import { Syne, DM_Sans } from "next/font/google";
import "./globals.css";
import { GoogleAdSenseScript } from "@/components/ads/GoogleAdSenseScript";
import { Providers } from "@/components/providers";
import { defaultMetadata } from "@/lib/seo";

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["500", "600", "700", "800"],
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = defaultMetadata;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${syne.variable} ${dmSans.variable}`}>
      <head>
        <meta name="google-adsense-account" content="ca-pub-2127687147278965" />
        <meta
          name="google-site-verification"
          content="saRJ9Npz0q3xLq0VaGE6cyY2oayMmaA-XWb9B8JZ7TY"
        />
      </head>
      <body className="min-h-screen font-[family-name:var(--font-body)] antialiased">
        <GoogleAdSenseScript />
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
