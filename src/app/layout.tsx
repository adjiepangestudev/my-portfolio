import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import { Inter } from "next/font/google";
import { Toaster } from "react-hot-toast";
import ScrollToTop from "@/components/ScrollToTop";


const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "PORTFOLIO | ADJIE PANGESTU",
  description: "Creat Your Dream Website With DjieTech",
  icons: {
    icon: [
      { url: "/A.png", sizes: "32x32", type: "image/x-icon" },
      { url: "/A.png", sizes: "192x192", type: "image/png" },
      { url: "/A.png", sizes: "512x512", type: "image/png" },
    ],
    apple: "/A.png", // untuk iOS/Apple devices
  },
};
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.className}`}
      >
        {children}
        <Toaster position="top-center" reverseOrder={false} />
        <ScrollToTop />

      </body>
    </html>
  );
}
