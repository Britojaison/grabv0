import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Grabv — Real Gravy, Zero Fuss",
  description:
    "Slow-cooked, batch-made gravy with zero preservatives. Just add your protein, heat, and eat.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="h-full">
      <body className="grain min-h-full flex flex-col bg-[#fdf8ee] text-[#136a36]">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
