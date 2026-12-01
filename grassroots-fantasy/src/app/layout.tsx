import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { AppChrome } from "@/components/layout/app-chrome";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Grassroots Fantasy League",
  description:
    "Grassroots Fantasy League (GRFL) is a multi-competition fantasy football platform for universities, polytechnics, academies, and verified local competitions.",
  openGraph: {
    title: "Grassroots Fantasy League",
    description: "Register to play Grassroots Fantasy League.",
    images: ["/logo.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Grassroots Fantasy League",
    description: "Register to play Grassroots Fantasy League.",
    images: ["/logo.png"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={jakarta.variable} suppressHydrationWarning>
      <body className="min-h-screen bg-white font-body text-[#111] antialiased">
        <AppChrome>{children}</AppChrome>
      </body>
    </html>
  );
}
