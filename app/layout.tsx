import type { Metadata } from "next";
import { Geist, Geist_Mono, Playfair_Display } from "next/font/google";
import "./globals.css";
import { SmoothScroll } from "@/components/common";
import JsonLd from "@/components/seo/JsonLd";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const playfairDisplay = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://vgen.studio"),
  title: {
    default:
      "Vgen Studio | Web Development, AI Automation & Content Agency in Goa",
    template: "%s | Vgen Studio",
  },
  description:
    "Vgen is a newly launched digital production studio in Goa: Next.js web development, AI agent automation, and content creation. Personal portfolio work while we open for first clients.",
  keywords: [
    "web development agency Goa",
    "AI automation agency India",
    "Next.js development agency",
    "content creation agency",
    "digital agency India",
    "AI agent services",
    "Vgen agency",
  ],
  authors: [{ name: "Vgen", url: "https://vgen.studio" }],
  creator: "Vgen",
  publisher: "Vgen",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://vgen.studio",
    siteName: "Vgen",
    title: "Vgen | Web, AI Automation & Content Agency",
    description:
      "Web development, AI agents, and content production from Goa, India.",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Vgen — digital production agency",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Vgen | Web, AI Automation & Content Agency",
    description:
      "Next.js development, AI automation, and content creation for ambitious brands.",
    images: ["/og.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  category: "technology",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${playfairDisplay.variable} h-full antialiased dark overflow-x-hidden`}
    >
      <head>
        {/* Pre-establish connections for 3rd-party origins used in the page */}
        <link rel="preconnect" href="https://img.youtube.com" />
        <link rel="preconnect" href="https://www.youtube-nocookie.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="min-h-full flex flex-col overflow-x-hidden w-full max-w-[100vw]">
        <JsonLd />
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
