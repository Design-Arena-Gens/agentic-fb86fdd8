import type { Metadata } from "next";
import { Space_Grotesk, Sora } from "next/font/google";
import "./globals.css";

const heading = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-heading",
});

const body = Sora({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-body",
});

export const metadata: Metadata = {
  title: "Nebula Studio — UI/UX Futurescapers",
  description:
    "Nebula Studio crafts immersive, conversion-led digital experiences. Explore our 2025-ready design language built on bold visuals, refined motion, and precision storytelling.",
  keywords: [
    "UI design agency",
    "UX studio",
    "product design",
    "brand design",
    "digital experience",
    "creative agency",
  ],
  openGraph: {
    title: "Nebula Studio — UI/UX Futurescapers",
    description:
      "A next-gen UI/UX agency shaping luminous digital experiences for visionaries.",
    url: "https://agentic-fb86fdd8.vercel.app",
    siteName: "Nebula Studio",
    locale: "en_US",
    type: "website",
  },
  metadataBase: new URL("https://agentic-fb86fdd8.vercel.app"),
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${heading.variable} ${body.variable} font-sans`}>
        {children}
      </body>
    </html>
  );
}
