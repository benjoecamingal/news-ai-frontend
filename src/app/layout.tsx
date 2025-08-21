import type { Metadata } from "next";
import {
  Geist,
  Geist_Mono,
  Chela_One,
  Amaranth,
  Roboto_Slab,
  DM_Sans,
} from "next/font/google";
import "./globals.css";

const chelaOne = Chela_One({
  variable: "--font-chela-one",
  subsets: ["latin"],
  weight: "400",
});

const amaranth = Amaranth({
  variable: "--font-amaranth",
  subsets: ["latin"],
  weight: "700",
});

const robotoSlab = Roboto_Slab({
  variable: "--font-roboto-slab",
  subsets: ["latin"],
  weight: "400",
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: "300",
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
  title: "news.ai",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${robotoSlab.variable} ${dmSans.variable} ${chelaOne.variable} ${amaranth.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
