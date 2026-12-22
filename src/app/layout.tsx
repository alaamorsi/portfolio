import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import type { ReactNode } from "react";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-display",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
});

const title = "Alaa Morsy Fathy — Mobile App Developer (Flutter · iOS & Android)";
const description =
  "Mobile app developer in Cairo shipping iOS and Android apps from idea to App Store & Google Play. Explore client outcomes or inspect Flutter architecture and code.";
const url = "https://alaamorsi.github.io/portfolio/";

export const metadata: Metadata = {
  metadataBase: new URL(url),
  title,
  description,
  alternates: { canonical: url },
  openGraph: {
    title,
    description,
    url,
    type: "website",
    images: [{ url: `${url}preview.jpg`, width: 1200, height: 630 }],
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f6f3ec" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0d" },
  ],
};

/** Applies the saved or system motion setting and active audience lens before first paint. */
const applyPrePaint = `let m,v;try{m=localStorage.getItem("motion")}catch{}document.documentElement.dataset.motion=m||(matchMedia("(prefers-reduced-motion: reduce)").matches?"off":"on");try{v=new URLSearchParams(location.search).get("view")}catch{}document.documentElement.dataset.view=v==="technical"?"technical":"client"`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${bricolage.variable} ${jakarta.variable} ${jetbrains.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: applyPrePaint }} />
        <noscript>
          <style>{`[style*="opacity:0"],[style*="translateY"]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
      </head>
      <body>
        {children}
        <div aria-hidden className="grain-overlay" />
      </body>
    </html>
  );
}
