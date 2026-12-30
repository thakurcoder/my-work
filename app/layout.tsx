import type { Metadata } from "next";
import { Smooch_Sans, PT_Sans, Lato, Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const smoochSans = Smooch_Sans({
  variable: "--font-smooch-sans",
  weight: "400",
  subsets: ["latin"],
});
const ptSans = PT_Sans({
  variable: "--font-pt-sans",
  weight: "400",
  subsets: ["latin"],
});
const lato = Lato({
  variable: "--font-lato",
  weight: "400",
  subsets: ["latin"],
});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "MY Work",
  description: "Platform for sharing my works ",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${smoochSans.className} ${ptSans.variable}${lato.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
