"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronDown,
  Menu,
  X,
  Phone,
  ClipboardCheck,
  UserPlus,
  FileDown,
  HandHeart,
  ShoppingBag,
} from "lucide-react";
import { ORG_INFO } from "@/data/elfosa";
import { ElfosaMark } from "./ElfosaMark";
import {
  ScrollProgressBar,
  snappySpring,
  smoothEase,
} from "@/components/motion/MotionPrimitives";

const NAV_LINKS = [
  { label: "Beranda", href: "/" },
  { label: "Profil", href: "/profil" },
  { label: "Pengkaderan", href: "/pengkaderan" },
  { label: "Program", href: "/program" },
  { label: "Syiar", href: "/syiar" },
];

const SERVICE_LINKS = [
  { label: "Pendaftaran", desc: "Oprec, RILMI & BASIC", href: "/daftar", icon: UserPlus },
  { label: "Unduhan", desc: "Kurikulum, Tajwid & SOP", href: "/unduhan", icon: FileDown },
  { label: "Donasi", desc: "Wakaf, RISE & Yatim", href: "/donasi", icon: HandHeart },
  { label: "Danus", desc: "Merchandise & Kuliner", href: "/danus", icon: ShoppingBag },
];

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  const isServiceActive = SERVICE_LINKS.some((s) => pathname.startsWith(s.href));

  return (
    <header className="sticky top-0 z-50 border-b border-[#FFCC9F] bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-14 md:h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="group flex items-center gap-2.5">
          <motion.div
            whileHover={{ rotate: -5, scale: 1.06 }}
            whileTap={{ scale: 0.94 }}
            transition={snappySpring}
            className="flex h-10 w-10 items-center justify-center"
          >
            <ElfosaMark className="h-10 w-10" priority />
          </motion.div>
          <div className="flex flex-col leading-tight">
            <span className="text-sm font-extrabold tracking-tight text-[#2B1D14] group-hover:text-[#FF6600] transition-colors">
              LDK Fokus Salam
            </span>
            <span className="text-[11px] font-semibold text-[#7A5C45]">
              UPI Purwakarta
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Navigasi Utama">
          {NAV_LINKS.map((item) => {
            const active =
              item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative rounded-lg px-3.5 py-2 text-sm font-semibold transition-colors ${
                  active
                    ? "text-[#FF6600]"
                    : "text-[#7A5C45] hover:bg-[#FFE3C7]/50 hover:text-[#2B1D14]"
                }`}
              >
                {item.label}
                {active && (
                  <motion.span
                    layoutId="nav-active-underline"
                    className="absolute inset-x-3 -bottom-[15px] h-[2.5px] rounded-full bg-[#FF6600]"
                    transition={snappySpring}
                  />
                )}
              </Link>
            );
          })}

          <div
            className="relative"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <button
              type="button"
              aria-expanded={servicesOpen}
              onClick={() => setServicesOpen((prev) => !prev)}
              className={`flex items-center gap-1 rounded-lg px-3.5 py-2 text-sm font-semibold transition-colors ${
                isServiceActive
                  ? "text-[#FF6600]"
                  : "text-[#7A5C45] hover:bg-[#FFE3C7]/50 hover:text-[#2B1D14]"
              }`}
            >
              Layanan
              <motion.span
                animate={{ rotate: servicesOpen ? 180 : 0 }}
                transition={{ duration: 0.2 }}
              >
                <ChevronDown className="h-4 w-4" strokeWidth={1.85} />
              </motion.span>
            </button>

            <AnimatePresence mode="wait">
              {servicesOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.96 }}
                  transition={snappySpring}
                  className="absolute left-0 top-full mt-2 w-64 rounded-2xl border border-[#FFCC9F] bg-white p-2 shadow-xl shadow-[#2B1D14]/8"
                >
                  {SERVICE_LINKS.map((s) => {
                    const Icon = s.icon;
                    return (
                      <Link
                        key={s.href}
                        href={s.href}
                        onClick={() => setServicesOpen(false)}
                        className="group flex items-center gap-3 rounded-xl p-2.5 transition-colors hover:bg-[#FFE3C7]/55"
                      >
                        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#FFE3C7] text-[#FF6600]">
                          <Icon className="h-4 w-4" strokeWidth={1.8} />
                        </div>
                        <div>
                          <div className="text-sm font-semibold text-[#2B1D14]">
                            {s.label}
                          </div>
                          <div className="text-[11px] text-[#7A5C45]">{s.desc}</div>
                        </div>
                      </Link>
                    );
                  })}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={`https://wa.me/${ORG_INFO.whatsappNumber}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp Humas"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#FFCC9F] text-[#2B1D14] transition-colors hover:bg-[#FFE3C7]"
          >
            <Phone className="h-4 w-4" strokeWidth={1.85} />
          </a>
          <motion.div
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.96 }}
            transition={snappySpring}
          >
            <Link
              href="/mutabaah"
              className="inline-flex items-center gap-2 rounded-xl bg-[#FF6600] px-4 py-2 text-sm font-bold text-[#2B1D14] transition-colors hover:bg-[#FF7C36]"
            >
              <ClipboardCheck className="h-4 w-4" strokeWidth={2} />
              Mutaba&apos;ah
            </Link>
          </motion.div>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Menu"
          aria-expanded={mobileOpen}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-50 lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <ScrollProgressBar />

      <AnimatePresence mode="wait">
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: smoothEase }}
            className="overflow-hidden border-t border-slate-200 bg-white lg:hidden"
          >
            <div className="space-y-1 px-4 py-4">
              {NAV_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="block rounded-xl px-3.5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-orange-50 hover:text-[#E75C16]"
                >
                  {item.label}
                </Link>
              ))}
              <div className="grid grid-cols-2 gap-1.5 pt-2">
                {SERVICE_LINKS.map((s) => (
                  <Link
                    key={s.href}
                    href={s.href}
                    onClick={() => setMobileOpen(false)}
                    className="rounded-xl bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-orange-50 hover:text-[#E75C16]"
                  >
                    {s.label}
                  </Link>
                ))}
              </div>
              <Link
                href="/mutabaah"
                onClick={() => setMobileOpen(false)}
                className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-[#FF6600] px-4 py-2.5 text-sm font-bold text-[#2B1D14]"
              >
                <ClipboardCheck className="h-4 w-4" />
                Mutaba&apos;ah
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
