import type { Metadata } from "next";
import "./globals.css";
import { Poppins } from "next/font/google";

import LayoutWrapper from "./components/LayoutWrapper";
import { Toaster } from "react-hot-toast";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins",
});

export const metadata: Metadata = {
  title: {
    default: "Acadivus Group",
    template: "%s",
  },
  description: "Study abroad with Acadivus Group",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${poppins.variable} min-h-screen flex flex-col`}>
        
        <LayoutWrapper>
          {children}
        </LayoutWrapper>

        {/* GLOBAL TOAST */}
        <Toaster position="top-right" />
      </body>
    </html>
  );
}