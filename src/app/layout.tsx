import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Syne } from "next/font/google";
import type { ReactNode } from "react";
import "./globals.css";

const syne = Syne({ subsets: ["latin"], weight: "700", variable: "--font-syne" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const jetbrains = JetBrains_Mono({ subsets: ["latin"], weight: "400", variable: "--font-jetbrains" });

const title = "Alaa Morsy Fathy, Flutter Developer";
const description = "Flutter developer in Cairo building Android and iOS apps, including Maat Stays and LinqUp.";
const url = "https://alaamorsi.github.io/portfolio/";

export const metadata: Metadata = {
  metadataBase: new URL(url),
  title,
  description,
  alternates: { canonical: url },
  openGraph: { title, description, url, type: "website", images: [{ url: `${url}preview.jpg`, width: 1200, height: 630 }] },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#09090b" };

/** Applies the saved or system motion setting before the first paint. */
const applyMotion = `let m;try{m=localStorage.getItem("motion")}catch{}document.documentElement.dataset.motion=m||(matchMedia("(prefers-reduced-motion: reduce)").matches?"off":"on")`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${syne.variable} ${inter.variable} ${jetbrains.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: applyMotion }} />
        <noscript><style>{`[style*="opacity:0"],[style*="translateY"]{opacity:1!important;transform:none!important}`}</style></noscript>
      </head>
      <body>{children}</body>
    </html>
  );
}
