import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Cairo, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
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

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-arabic",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
});

const title = "Alaa Morsy Fathy — Mobile & Frontend Developer (React Native · React · Flutter)";
const description =
  "Mobile & frontend developer in Cairo shipping iOS, Android, and web apps with React Native, React, TypeScript, and Flutter — including Maat Stays.";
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

/** Applies saved/system motion, theme, URL language/RTL (English by default), and audience lens before first paint. */
const applyPrePaint = `let m,v,t,lang="en";try{m=localStorage.getItem("motion");t=localStorage.getItem("theme");localStorage.removeItem("lang")}catch{}document.documentElement.dataset.motion=m||(matchMedia("(prefers-reduced-motion: reduce)").matches?"off":"on");document.documentElement.dataset.theme=(t==="dark"||t==="light")?t:(matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light");try{let p=new URLSearchParams(location.search);v=p.get("view");if(p.get("lang")==="ar")lang="ar"}catch{}document.documentElement.dataset.view=v==="technical"?"technical":"client";document.documentElement.lang=lang;document.documentElement.dir=lang==="ar"?"rtl":"ltr"`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      dir="ltr"
      suppressHydrationWarning
      className={`${bricolage.variable} ${jakarta.variable} ${cairo.variable} ${jetbrains.variable}`}
    >
      <head>
        <link rel="preconnect" href="https://www.youtube.com" />
        <link rel="preconnect" href="https://s.ytimg.com" />
        <link rel="preconnect" href="https://i.ytimg.com" />
        <link rel="preload" as="script" href="https://www.youtube.com/iframe_api" />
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
