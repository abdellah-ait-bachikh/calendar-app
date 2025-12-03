import "./globals.css";
import type { Metadata } from "next";
import { Rubik } from "next/font/google";
import "./globals.css";
import GlobalStateProvider from "@/components/providers/GlobalStateProvider";

const rubikMono = Rubik({
  variable: "--font-rubik-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Calendary App",
  description: "Handle All Days",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <body
        className={`${rubikMono.variable} antialiased h-full bg-neutral-100`}
      >
        <GlobalStateProvider>
         {children}
        </GlobalStateProvider>
      </body>
    </html>
  );
}