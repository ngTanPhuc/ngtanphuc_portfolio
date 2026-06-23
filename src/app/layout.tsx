import type { Metadata } from "next";
import { Playfair_Display } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "NGUYỄN TẤN PHÚC — AI ENGINEER",
  description:
    "CS student specializing in ML, deep learning, and computer vision. Bridging AI models with production software.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.className} antialiased`}>
      <body className="dithered-overlay">{children}</body>
    </html>
  );
}