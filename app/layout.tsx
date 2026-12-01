import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { MotionController } from "@/components/motion-controller";
import { BusinessStructuredData } from "@/components/business-structured-data";
import { PublicAnalytics } from "@/components/public-analytics";
import { SITE_URL } from "@/lib/site-metadata";
import "./globals.css";
import "./portfolio-enhancements.css";
import "./minnlawn-portfolio.css";
import "./business-extensions.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Web Development & Business Technology Solutions | Rochester, MN",
    template: "%s | Aaland Web Design & Business Solutions",
  },
  description:
    "Professional web development, custom digital solutions, and technical support for businesses and organizations in Rochester, Minnesota and beyond.",
  authors: [{ name: "Rebecca Aaland" }],
  creator: "Rebecca Aaland",
  metadataBase: new URL(SITE_URL),
  verification: {
    google: "RbevpWa_IZwBUPSQDoubqD8KQA1-eOP3VwNSTLGcQao",
  },
  openGraph: {
    title: "Aaland Web Design & Business Solutions",
    description:
      "Professional web development, custom digital solutions, and technical support for businesses and organizations.",
    url: "/",
    siteName: "Aaland Web Design & Business Solutions",
    type: "website",
    images: ["/opengraph-image"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Aaland Web Design & Business Solutions",
    description:
      "Web development, custom digital solutions, and technical support for businesses and organizations.",
    images: ["/opengraph-image"],
  },
  icons: {
    icon: "/favicon.png",
    shortcut: "/favicon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      id="top"
      suppressHydrationWarning
      data-scroll-behavior="smooth"
    >
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        <BusinessStructuredData />
        <PublicAnalytics />
        <MotionController />
        {children}
      </body>
    </html>
  );
}
