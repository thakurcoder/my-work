import type { Metadata } from "next";
import { Smooch_Sans, PT_Sans, Lato, Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/common/Navbar";
import Footer from "@/components/common/Footer";
import { ClerkProvider } from "@clerk/nextjs";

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
    <ClerkProvider>
      <html
        lang="en"
        className={`${smoochSans.variable} ${ptSans.variable} ${lato.variable} ${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      >
        <body className="min-h-full flex flex-col">
          <Navbar />
          {children}
          <Footer />
        </body>
      </html>
    </ClerkProvider>
  );
}
