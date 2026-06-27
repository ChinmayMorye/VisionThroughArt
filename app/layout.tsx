import type { Metadata } from "next";
import { Quicksand, Raleway } from "next/font/google";
import "./globals.css";
import SmoothScrollProvider from "@/components/providers/SmoothScrollProvider";
import CustomCursor from "@/components/ui/CustomCursor";
import ScrollProgress from "@/components/ui/ScrollProgress";

const quicksand = Quicksand({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-quicksand",
  display: "swap",
});

const raleway = Raleway({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-raleway",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://drushtimorye.com"),
  title: "Drushti Morye — Graphic Designer & Illustrator",
  description:
    "Portfolio of Drushti Morye, a BFA Applied Art graduate specializing in branding, illustration, graphic design, ad campaigns, and creative direction. Turning ideas into unforgettable visuals.",
  keywords: [
    "graphic designer",
    "illustrator",
    "branding",
    "Drushti Morye",
    "portfolio",
    "ad campaigns",
    "packaging design",
    "social media design",
    "Mumbai",
    "India",
  ],
  authors: [{ name: "Drushti Morye" }],
  creator: "Drushti Morye",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://drushtimorye.com",
    title: "Drushti Morye — Graphic Designer & Illustrator",
    description:
      "Branding • Illustration • Ad Campaigns • Digital Creatives • Concept Art. Designs with vibe, depth, and a dash of delulu.",
    siteName: "Drushti Morye Portfolio",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Drushti Morye — Graphic Designer & Illustrator",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Drushti Morye — Graphic Designer & Illustrator",
    description: "Designs with vibe, depth, and a dash of delulu.",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${quicksand.variable} ${raleway.variable}`}>
      <body className={`${quicksand.className} antialiased bg-white text-black overflow-x-hidden`}>
        <SmoothScrollProvider>
          <CustomCursor />
          <ScrollProgress />
          {children}
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
