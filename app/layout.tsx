import React from 'react';
import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta-sans",
  weight: ["200", "300", "400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Platform Users Dashboard | Seedicon Admin",
  description: "Manage and monitor all users, partnerships, events, and requests registered on the Seedicon platform",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <body className={`${plusJakartaSans.variable} font-sans h-full bg-[#f8faff] text-foreground dark:text-dark-foreground antialiased`}>
        {children}
      </body>
    </html>
  );
}
