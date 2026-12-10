"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Music, Camera, ArrowRight, BookOpenText } from "lucide-react";
import { FIVE_PILLARS, FLAGSHIP_PROGRAMS } from "@/data/elfosa";
import {
  PageHeroHeader,
  Reveal,
  HoverCard,
  SlidingTabs,
  smoothEase,
} from "@/components/motion/MotionPrimitives";

const CATEGORIES = [
  "Semua",
  "Aksi Sosial",
  "Kaderisasi",
  "Syiar & Intelektual",
  "Syiar & Sosial",
  "Rihlah & Sosial",
];

export default function ProgramPage() {
  const [activeCategory, setActiveCategory] = useState("Semua");

  const filtered =
    activeCategory === "Semua"
      ? FLAGSHIP_PROGRAMS
      : FLAGSHIP_PROGRAMS.filter((p) => p.category === activeCategory);

  return (
    <div className="bg-white text-[#2B1D14]">
      <PageHeroHeader
        badge="Katalog Program"
        title="Program Kerja &"
        highlight="Unit Kreatif."
        description="5 pilar strategis, 8 agenda unggulan, dan tim kreatif lapangan."
      />

      <section className="py-4 md:py-10 border-b border-[#FFCC9F] bg-[#FFE3C7]/55">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex overflow-x-auto no-scrollbar gap-2.5 -mx-4 px-4 md:mx-0 md:px-0 md:grid md:grid-cols-2 lg:grid-cols-5 md:gap-3">
            {FIVE_PILLARS.map((p, i) => (
              <div
                key={p.id}
                className="shrink-0 w-[48vw] max-w-[175px] md:w-auto md:max-w-none rounded-xl md:rounded-2xl border border-[#FFCC9F] bg-white px-3.5 py-2.5 md:px-4 md:py-3.5"
              >
                <div className="text-[10px] md:text-[11px] font-extrabold text-[#FF6600]">0{i + 1}</div>
                <div className="mt-0.5 text-xs md:text-sm font-semibold md:font-bold text-[#2B1D14]">
                  {p.title}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-6 md:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-3 md:gap-4 sm:flex-row sm:items-center sm:justify-between">
            <h2 className="text-lg md:text-2xl font-extrabold text-[#2B1D14]">
              8 Kegiatan Unggulan
            </h2>
            <div className="overflow-x-auto no-scrollbar -mx-4 px-4 md:mx-0 md:px-0">
              <SlidingTabs
                layoutId="program-category-tabs"
                active={activeCategory}
                onChange={setActiveCategory}
                className="flex-nowrap md:flex-wrap"
                tabs={CATEGORIES.map((cat) => ({ key: cat, label: cat }))}
              />
            </div>
          </div>

          <motion.div
            layout
            className="mt-5 md:mt-10 grid grid-cols-2 gap-2.5 md:gap-5 lg:grid-cols-4"
          >
            <AnimatePresence mode="popLayout">
              {filtered.map((prog, idx) => (
                <motion.div
                  layout
                  key={prog.id}
                  initial={{ opacity: 0, scale: 0.95, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.92 }}
                  transition={{ duration: 0.24, ease: smoothEase }}
                >
                  <HoverCard className="flex h-full flex-col overflow-hidden rounded-xl md:rounded-3xl border border-[#FFCC9F] bg-white hover:border-[#FF7C36]">
                    <div
                      className={`p-3 md:p-5 ${
                        idx % 3 === 1
                          ? "bg-[#2B1D14] text-white"
                          : "bg-[#FFE3C7]/60 text-[#2B1D14]"
                      }`}
                    >
                      <span
                        className={`inline-block rounded-full px-2 py-0.5 text-[9px] md:text-[10px] font-bold ${
                          idx % 3 === 1
                            ? "bg-[#FFB669]/20 text-[#FFB669]"
                            : "bg-[#FFB669]/55 text-[#2B1D14]"
                        }`}
                      >
                        {prog.highlight}
                      </span>
                      <h3 className="mt-2 md:mt-3 text-sm md:text-base font-semibold md:font-extrabold leading-snug">
                        {prog.title}
                      </h3>
                    </div>
                    <div className="flex flex-1 flex-col justify-between p-3 md:p-5">
                      <p className="text-[11px] md:text-xs leading-relaxed text-[#7A5C45] line-clamp-2">
                        {prog.summary}
                      </p>
                      <Link
                        href="/daftar"
                        className="mt-2.5 md:mt-4 inline-flex items-center gap-1 text-[11px] md:text-xs font-bold text-[#FF6600] hover:underline"
                      >
                        Daftar
                        <ArrowRight className="h-3 w-3 md:h-3.5 md:w-3.5" />
                      </Link>
                    </div>
                  </HoverCard>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      <section className="py-6 md:py-14 bg-[#FFE3C7]/55 border-t border-[#FFCC9F]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-lg md:text-xl font-extrabold text-[#2B1D14] mb-3.5 md:mb-6">
            Unit Kreatif
          </h2>
          <div className="grid gap-3 md:gap-5 md:grid-cols-2">
            <Reveal className="rounded-xl md:rounded-3xl border border-[#FFCC9F] bg-white p-3.5 md:p-6 flex items-center gap-3.5 md:gap-4">
              <div className="flex h-10 w-10 md:h-12 md:w-12 shrink-0 items-center justify-center rounded-xl md:rounded-2xl bg-[#FFB669] text-[#2B1D14]">
                <Music className="h-5 w-5 md:h-6 md:w-6" />
              </div>
              <div>
                <h3 className="text-sm md:text-base font-semibold md:font-extrabold text-[#2B1D14]">
                  Tim Hadroh
                </h3>
                <p className="mt-0.5 text-[11px] md:text-xs text-[#7A5C45] line-clamp-2">
                  Seni musik Islami untuk agenda kampus dan masyarakat Purwakarta.
                </p>
              </div>
            </Reveal>

            <Reveal
              delay={0.08}
              className="rounded-xl md:rounded-3xl border border-[#FFCC9F] bg-white p-3.5 md:p-6 flex items-center gap-3.5 md:gap-4"
            >
              <div className="flex h-10 w-10 md:h-12 md:w-12 shrink-0 items-center justify-center rounded-xl md:rounded-2xl bg-[#2B1D14] text-[#FFB669]">
                <Camera className="h-5 w-5 md:h-6 md:w-6" />
              </div>
              <div>
                <h3 className="text-sm md:text-base font-semibold md:font-extrabold text-[#2B1D14]">
                  Tim Media Syiar
                </h3>
                <p className="mt-0.5 text-[11px] md:text-xs text-[#7A5C45] line-clamp-2">
                  Dokumentasi, desain kajian RILMI, dan publikasi digital.
                </p>
                <Link
                  href="/syiar"
                  className="mt-1.5 inline-flex items-center gap-1 text-[11px] md:text-xs font-bold text-[#FF6600]"
                >
                  <BookOpenText className="h-3.5 w-3.5" />
                  Buka Syiar
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}
