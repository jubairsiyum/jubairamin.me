import "@/app/styles/globals.css";
import Script from "next/script";
import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Space_Grotesk } from "next/font/google";
import { gitlabmono } from "./assets/font/font";
import Navbar from "./components/global/Navbar";
import Footer from "./components/global/Footer";
import { Providers } from "./providers";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
  variable: "--font-bricolage",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-space-grotesk",
});

const siteMeta = {
  title: "Jubair Amin Siyum | Full-Stack, Laravel, Cloud & AI Engineer",
  description:
    "Tech Lead at Endow Corporation (Tech, Education & Travel) specializing in Full-Stack engineering, LAMPP & Laravel systems, MySQL optimization, cloud infrastructure, and practical AI automation integrations.",
  url: "https://jubairamin.pro",
  ogImage: "/images/profile/jubair-amin.jpg",
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F7F6F4" },
    { media: "(prefers-color-scheme: dark)", color: "#18191D" },
  ],
};

export const metadata: Metadata = {
  title: {
    default: siteMeta.title,
    template: "%s | Jubair Amin Siyum",
  },
  metadataBase: new URL(siteMeta.url),
  description: siteMeta.description,
  keywords: [
    "Jubair Amin Siyum",
    "Full-Stack Engineer",
    "Tech Lead",
    "LAMPP Stack",
    "Laravel",
    "MySQL",
    "AI Automation Integrations",
    "Cloud DevOps",
    "Next.js",
    "Endow Corporation",
    "Endow Tech",
  ],
  openGraph: {
    title: siteMeta.title,
    url: siteMeta.url,
    siteName: "jubairamin.pro",
    locale: "en_US",
    type: "website",
    description: siteMeta.description,
    images: [
      {
        url: siteMeta.ogImage,
        width: 864,
        height: 1152,
        alt: "Jubair Amin Siyum",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteMeta.title,
    description: siteMeta.description,
    creator: "@jubair_siyum",
  },
  alternates: {
    canonical: siteMeta.url,
  },
  other: {
    "google-site-verification": "IzcWMgn5Qjf-LCtA337KTGjivsf9bmod_1pZ-jxYQh8",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${bricolage.variable} ${spaceGrotesk.variable} ${gitlabmono.variable}`}
    >
      <body
        suppressHydrationWarning
        className="min-h-screen flex flex-col bg-canvas text-ink font-sans antialiased selection:bg-accent selection:text-white"
      >
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[200] focus:px-4 focus:py-2.5 focus:rounded-md focus:bg-accent focus:text-white focus:border-2 focus:border-outline focus:text-sm focus:font-semibold"
        >
          Skip to main content
        </a>
        <Providers>
          <Navbar />
          <div id="main-content" className="flex-1 flex flex-col w-full min-w-0 overflow-x-clip">
            {children}
          </div>
          <Footer />
        </Providers>
        {process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID && (
          <Script
            defer
            src="https://cloud.umami.is/script.js"
            data-website-id={process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID}
          />
        )}
      </body>
    </html>
  );
}
