import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geist = Geist({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "One Brain — Focus on what matters",
  description: "The productivity app that helps you capture, schedule, and focus.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${geist.className} h-full antialiased`}>
      <body className="min-h-full bg-[#F4F4F6] text-[#0F172A]">{children}</body>
    </html>
  );
}
