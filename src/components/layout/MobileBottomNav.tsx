"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { snappySpring } from "@/components/motion/MotionPrimitives";
import {
  Home,
  LayoutGrid,
  UserPlus,
  HandHeart,
  ClipboardCheck,
} from "lucide-react";

const ITEMS = [
  { label: "Beranda", href: "/", icon: Home },
  { label: "Program", href: "/program", icon: LayoutGrid },
  { label: "Daftar", href: "/daftar", icon: UserPlus },
  { label: "Donasi", href: "/donasi", icon: HandHeart },
  { label: "Mutaba'ah", href: "/mutabaah", icon: ClipboardCheck },
];

export function MobileBottomNav() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Navigasi Cepat Mobile"
      className="fixed bottom-0 inset-x-0 z-50 border-t border-[#FFCC9F] bg-white/95 backdrop-blur-md md:hidden"
    >
      <div className="mx-auto grid max-w-md grid-cols-5 px-1.5 py-1.5">
        {ITEMS.map((item) => {
          const Icon = item.icon;
          const active =
            item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`relative flex min-h-[44px] flex-col items-center justify-center gap-0.5 rounded-xl px-1 text-[10px] font-bold transition-colors ${
                active ? "text-[#2B1D14]" : "text-[#7A5C45]"
              }`}
            >
              {active && (
                <motion.span
                  layoutId="mobile-bottom-active"
                  transition={snappySpring}
                  className="absolute inset-0 rounded-xl bg-[#FFE3C7] -z-10"
                />
              )}
              <Icon className="h-4 w-4" strokeWidth={active ? 2.2 : 1.8} />
              <span className="leading-none">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
