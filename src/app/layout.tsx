import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Dr. Disha Syal - Gastroenterologist & Hepatologist",
  description: "Expert gastroenterology and hepatology care by Dr. Disha Syal. Book appointments, manage reports, and access your health records online.",
  keywords: "Dr Disha Syal, gastroenterologist, hepatologist, liver specialist, digestive health, book appointment",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
