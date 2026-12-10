"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Mail, Phone, ArrowUp } from "lucide-react";
import { ORG_INFO } from "@/data/elfosa";
import { ElfosaMark } from "./ElfosaMark";
import { snappySpring } from "@/components/motion/MotionPrimitives";

const QUICK_LINKS = [
  { label: "PROFIL", href: "/profil" },
  { label: "PENGKADERAN", href: "/pengkaderan" },
  { label: "PROGRAM", href: "/program" },
  { label: "SYIAR", href: "/syiar" },
  { label: "DONASI", href: "/donasi" },
  { label: "DAFTAR", href: "/daftar" },
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#2B1D14] text-white">
      <div className="mx-auto max-w-7xl px-4 pt-12 pb-6 sm:px-6 md:pt-20 md:pb-8 lg:px-8">
        {/* Top 3-Column Editorial Grid */}
        <div className="grid gap-10 md:grid-cols-12 md:items-start">
          {/* Left: Bold Tagline + Circular Social Buttons */}
          <div className="md:col-span-4 space-y-6">
            <h2 className="text-3xl font-bold tracking-tight text-white leading-[1.1] sm:text-4xl">
              Bergerak
              <br />
              menebar
              <br />
              manfaat.
            </h2>
            <div className="flex items-center gap-2.5">
              <motion.a
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.94 }}
                transition={snappySpring}
                href={ORG_INFO.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/8 text-[#FFE3C7] transition-colors hover:border-[#FF6600] hover:bg-[#FF6600] hover:text-[#2B1D14]"
              >
                <svg
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.94 }}
                transition={snappySpring}
                href={`https://wa.me/${ORG_INFO.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/8 text-[#FFE3C7] transition-colors hover:border-[#FF6600] hover:bg-[#FF6600] hover:text-[#2B1D14]"
              >
                <Phone className="h-4 w-4" />
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.94 }}
                transition={snappySpring}
                href={`mailto:${ORG_INFO.email}`}
                aria-label="Email"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/8 text-[#FFE3C7] transition-colors hover:border-[#FF6600] hover:bg-[#FF6600] hover:text-[#2B1D14]"
              >
                <Mail className="h-4 w-4" />
              </motion.a>
              <motion.button
                type="button"
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.94 }}
                transition={snappySpring}
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                aria-label="Kembali ke atas"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/8 text-[#FFE3C7] transition-colors hover:border-[#FF6600] hover:bg-[#FF6600] hover:text-[#2B1D14]"
              >
                <ArrowUp className="h-4 w-4" />
              </motion.button>
            </div>
          </div>

          {/* Center: Quick Links 2x3 Pill Grid */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#FFE3C7]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#FFB669]" />
              Quick links
            </div>
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
              {QUICK_LINKS.map((item) => (
                <motion.div
                  key={item.href}
                  whileHover={{ scale: 1.03, y: -1 }}
                  whileTap={{ scale: 0.96 }}
                  transition={snappySpring}
                >
                  <Link
                    href={item.href}
                    className="flex min-h-[44px] items-center justify-center rounded-full border border-white/10 bg-white/[0.06] px-4 py-2.5 text-[11px] font-bold tracking-wider text-[#FFE3C7] transition-colors hover:border-[#FF6600] hover:bg-[#FF6600] hover:text-[#2B1D14]"
                  >
                    {item.label}
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right: Contact */}
          <div className="md:col-span-3 space-y-4">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#FFE3C7]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#FFB669]" />
              Contact
            </div>
            <div className="space-y-2.5 text-xs text-orange-100/80 leading-relaxed">
              <div>
                <a
                  href={`mailto:${ORG_INFO.email}`}
                  className="hover:text-white transition-colors"
                >
                  {ORG_INFO.email}
                </a>
              </div>
              <div>
                <a
                  href={`https://wa.me/${ORG_INFO.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  {ORG_INFO.whatsappDisplay}
                </a>
              </div>
              <p className="pt-1 text-orange-100/65 max-w-[220px]">
                {ORG_INFO.address}
                <br />
                {ORG_INFO.campus}
              </p>
            </div>
          </div>
        </div>

        {/* Oversized Editorial Brand Wordmark (Rvysion-style with official logo as 'o') */}
        <div className="mt-12 md:mt-16 select-none">
          <div className="relative flex items-center justify-center md:justify-between">
            <div className="flex items-center justify-center w-full text-[clamp(3.75rem,17vw,12.5rem)] font-extrabold tracking-[-0.045em] leading-[0.88] text-white">
              <span>Elf</span>
              <motion.span
                whileHover={{ rotate: 12, scale: 1.06 }}
                transition={snappySpring}
                className="mx-[0.03em] inline-flex h-[0.76em] w-[0.76em] shrink-0 items-center justify-center rounded-full bg-white p-[0.03em] shadow-lg"
              >
                <ElfosaMark className="h-full w-full" />
              </motion.span>
              <span>sa</span>
              <span className="ml-[0.06em] self-start mt-[0.08em] inline-block h-[0.22em] w-[0.22em] rounded-full bg-[#FF6600]" />
            </div>
          </div>
        </div>

        {/* Bottom Legal & Secondary Links */}
        <div className="mt-6 md:mt-8 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-5 text-[11px] text-orange-100/70 sm:flex-row">
          <p>
            © 2026 {ORG_INFO.officialName} • {ORG_INFO.campus}.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-5">
            <Link href="/mutabaah" className="hover:text-white transition-colors">
              Mutaba&apos;ah
            </Link>
            <Link href="/unduhan" className="hover:text-white transition-colors">
              Unduhan
            </Link>
            <Link href="/danus" className="hover:text-white transition-colors">
              Danus
            </Link>
            <Link href="/admin" className="hover:text-white transition-colors">
              Admin
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
