import type { Metadata } from "next";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/inter/700.css";
import "@fontsource/inter/800.css";
import "@fontsource/roboto/400.css";
import "@fontsource/roboto/500.css";
import "@fontsource/roboto/700.css";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { MobileBottomNav } from "@/components/layout/MobileBottomNav";
import { MotionProvider } from "@/components/motion/MotionProvider";

export const metadata: Metadata = {
  title: {
    default: "LDK Fokus Salam (Elfosa) — Bergerak Menebar Manfaat | UPI Purwakarta",
    template: "%s | LDK Fokus Salam UPI Purwakarta",
  },
  description:
    "Website resmi Lembaga Dakwah Kampus (LDK) Fokus Salam (Elfosa) Universitas Pendidikan Indonesia Kampus di Purwakarta. Berdiri sejak 2014 — Bergerak Menebar Manfaat.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-white text-[#2B1D14] selection:bg-[#FFE3C7] selection:text-[#2B1D14] pb-16 md:pb-0">
        <MotionProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <MobileBottomNav />
        </MotionProvider>
      </body>
    </html>
  );
}
