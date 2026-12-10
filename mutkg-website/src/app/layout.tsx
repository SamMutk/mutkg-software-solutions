import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  weight: ["600", "700", "800"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title:
    "Mutk-G Software Solutions Ltd. | Building Software. Sustaining Growth.",
  description:
    "Kenyan software development, business automation, ongoing system maintenance, and scalable SaaS solutions for SMEs, schools, clinics, and growing organizations.",
  keywords: [
    "Software Development Kenya",
    "Custom Business Software Nairobi",
    "SME Management Software Kenya",
    "M-Pesa API Integration",
    "Mutk-G Software Solutions",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${jakarta.variable} ${inter.variable}`}>
      <body className="min-h-screen flex flex-col bg-offwhite text-navy-900 selection:bg-electric-500 selection:text-white">
        <Navbar />
        <div className="flex-1">{children}</div>
        <Footer />
      </body>
    </html>
  );
}
