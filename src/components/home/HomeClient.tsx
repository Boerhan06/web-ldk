"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  Compass,
  Radio,
  HandHeart,
  ShoppingBag,
  TentTree,
  Check,
  Plus,
  UsersRound,
  Scale,
  GraduationCap,
  CalendarRange,
  Quote,
} from "lucide-react";
import {
  ORG_INFO,
  IMPACT_STATS,
  FIVE_PILLARS,
  FLAGSHIP_PROGRAMS,
  KADERISASI_PHASES,
  TESTIMONIALS,
  FAQ_ITEMS,
} from "@/data/elfosa";
import { Mosque3DScene } from "@/components/home/Mosque3DScene";
import {
  Reveal,
  StaggerContainer,
  StaggerItem,
  HoverCard,
  AnimatedCounter,
  MaskedHeadline,
  snappySpring,
  smoothEase,
} from "@/components/motion/MotionPrimitives";

const PILLAR_ICONS: Record<string, React.ComponentType<{ className?: string; strokeWidth?: number }>> = {
  Compass,
  Megaphone: Radio,
  HeartHandshake: HandHeart,
  Store: ShoppingBag,
  Trees: TentTree,
};

const ECOSYSTEM_BADGES = [
  "UPI Purwakarta",
  "Kajian RILMI",
  "Pembinaan Qur'ani",
  "Tim Hadroh",
  "Aksi Sosial",
  "Bisnis Mandiri",
];

export function HomeClient() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="bg-white text-[#2B1D14]">
      {/* 1. HERO (Light 60%: Soft #FFE3C7 to #FFFFFF) */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#FFE3C7]/65 via-[#FFE3C7]/20 to-white pt-6 pb-8 md:pt-18 md:pb-24">
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-6 md:gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6 space-y-3.5 md:space-y-6">
              <h1 className="text-2xl font-extrabold tracking-tight text-[#2B1D14] md:text-5xl lg:text-[3.5rem] leading-[1.12] md:leading-[1.08]">
                <MaskedHeadline text="Bergerak Menebar" highlight="Manfaat." />
              </h1>

              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: 0.14, ease: smoothEase }}
                className="text-xs md:text-lg text-[#7A5C45] leading-relaxed max-w-lg"
              >
                {ORG_INFO.heroCopy}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: 0.22, ease: smoothEase }}
                className="flex flex-wrap items-center gap-2.5 md:gap-3 pt-1"
              >
                <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.96 }} transition={snappySpring}>
                  <Link
                    href="/daftar"
                    className="group inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-[#FF6600] px-5 md:px-6 py-2.5 md:py-3.5 text-xs md:text-sm font-bold text-[#2B1D14] transition-colors hover:bg-[#FF7C36]"
                  >
                    Gabung
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </Link>
                </motion.div>
                <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.96 }} transition={snappySpring}>
                  <Link
                    href="/program"
                    className="inline-flex min-h-[42px] items-center rounded-xl border border-[#FFCC9F] bg-white px-5 md:px-6 py-2.5 md:py-3.5 text-xs md:text-sm font-bold text-[#2B1D14] transition-colors hover:bg-[#FFE3C7]"
                  >
                    Program
                  </Link>
                </motion.div>
              </motion.div>
            </div>

            {/* Interactive 3D Mosque Diorama (Three.js — visible on both Mobile & Desktop) */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.1, ease: smoothEase }}
              className="lg:col-span-6"
            >
              <Mosque3DScene />
            </motion.div>
          </div>

          {/* 2. ECOSYSTEM STRIP */}
          <Reveal delay={0.08} className="mt-5 md:mt-14">
            <div className="rounded-xl md:rounded-2xl border border-[#FFCC9F] bg-white p-2.5 md:p-4">
              <div className="flex overflow-x-auto no-scrollbar gap-2 md:grid md:grid-cols-3 lg:grid-cols-6 md:gap-2.5">
                {ECOSYSTEM_BADGES.map((item) => (
                  <div
                    key={item}
                    className="shrink-0 flex items-center justify-center rounded-lg md:rounded-xl bg-[#FFE3C7]/60 px-3 py-2 text-[11px] md:text-xs font-bold text-[#2B1D14] whitespace-nowrap"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 3. 5 PILAR (White Section + Soft Peach Cards) */}
      <section className="py-6 md:py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="flex items-end justify-between md:block md:text-center md:max-w-xl md:mx-auto">
            <h2 className="text-lg md:text-3xl font-extrabold tracking-tight text-[#2B1D14]">
              5 Pilar Program
            </h2>
            <span className="text-[11px] font-semibold text-[#7A5C45] md:hidden">
              Geser →
            </span>
          </Reveal>

          <StaggerContainer className="mt-4 md:mt-12 flex overflow-x-auto no-scrollbar snap-x snap-mandatory gap-2.5 -mx-4 px-4 pb-1 md:mx-0 md:px-0 md:pb-0 md:grid md:grid-cols-2 lg:grid-cols-5 md:gap-5">
            {FIVE_PILLARS.map((pillar) => {
              const Icon = PILLAR_ICONS[pillar.icon] || Compass;
              return (
                <StaggerItem
                  key={pillar.id}
                  className="w-[62vw] max-w-[210px] shrink-0 snap-start md:w-auto md:max-w-none"
                >
                  <HoverCard className="group h-full rounded-xl md:rounded-2xl border border-[#FFCC9F] bg-[#FFE3C7]/35 p-3.5 md:p-6 text-left md:text-center transition-colors hover:border-[#FF7C36] hover:bg-[#FFE3C7]/65 flex flex-col md:items-center">
                    <motion.div
                      whileHover={{ rotate: -6, scale: 1.08 }}
                      transition={snappySpring}
                      className="flex h-9 w-9 md:h-11 md:w-11 items-center justify-center rounded-xl md:rounded-2xl bg-[#FFB669]/45 text-[#2B1D14] mb-2.5 md:mb-4 group-hover:bg-[#FF6600] group-hover:text-[#2B1D14] transition-colors"
                    >
                      <Icon className="h-4 w-4 md:h-5 md:w-5" strokeWidth={1.75} />
                    </motion.div>
                    <h3 className="text-sm font-semibold md:font-bold text-[#2B1D14]">
                      {pillar.title}
                    </h3>
                    <p className="mt-1 md:mt-2 text-xs leading-relaxed text-[#7A5C45] line-clamp-2">
                      {pillar.desc}
                    </p>
                  </HoverCard>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>
      </section>

      {/* 4. IMPACT BANNER (#2B1D14 Warm Dark Espresso) */}
      <section className="py-4 md:py-6 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="relative overflow-hidden rounded-2xl md:rounded-[2rem] bg-[#2B1D14] px-4 py-5 md:px-12 md:py-12 text-white islamic-lattice">
              <div className="relative grid items-center gap-5 md:gap-8 lg:grid-cols-12">
                <div className="lg:col-span-5 space-y-2.5 md:space-y-4">
                  <h2 className="text-lg md:text-3xl font-extrabold leading-tight">
                    Dakwah Kampus{" "}
                    <span className="text-[#FFB669]">Terukur &amp; Hangat</span>
                  </h2>
                  <p className="text-xs md:text-sm text-[#FFE3C7]/85">
                    Tata kelola berbasis data dan kode etik ikhwan-akhwat profesional.
                  </p>
                  <div className="pt-1">
                    <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.96 }} transition={snappySpring} className="inline-block">
                      <Link
                        href="/profil"
                        className="group inline-flex min-h-[40px] items-center gap-2 rounded-xl bg-[#FF6600] px-4 md:px-5 py-2 md:py-2.5 text-xs md:text-sm font-bold text-[#2B1D14] hover:bg-[#FF7C36]"
                      >
                        Struktur 2026
                        <ArrowRight className="h-3.5 w-3.5 md:h-4 md:w-4 transition-transform duration-200 group-hover:translate-x-1" />
                      </Link>
                    </motion.div>
                  </div>
                </div>

                <div className="lg:col-span-7 grid grid-cols-2 gap-2.5 md:gap-4 sm:grid-cols-4">
                  {IMPACT_STATS.map((stat, idx) => (
                    <motion.div
                      key={stat.label}
                      whileHover={{ y: -3 }}
                      transition={snappySpring}
                      className="rounded-xl md:rounded-2xl border border-[#FFCC9F]/20 bg-white/5 p-3 md:p-5"
                    >
                      <div className="mb-1.5 md:mb-2 flex h-7 w-7 md:h-8 md:w-8 items-center justify-center rounded-lg bg-[#FFB669]/20 text-[#FFB669]">
                        {idx === 0 && <UsersRound className="h-3.5 w-3.5 md:h-4 md:w-4" />}
                        {idx === 1 && <Scale className="h-3.5 w-3.5 md:h-4 md:w-4" />}
                        {idx === 2 && <GraduationCap className="h-3.5 w-3.5 md:h-4 md:w-4" />}
                        {idx === 3 && <CalendarRange className="h-3.5 w-3.5 md:h-4 md:w-4" />}
                      </div>
                      <div className="text-xl md:text-3xl font-extrabold text-white">
                        <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                      </div>
                      <div className="mt-0.5 md:mt-1 text-[11px] md:text-xs font-bold text-[#FFE3C7]">
                        {stat.label}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 5. PROGRAM UNGGULAN */}
      <section className="py-6 md:py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="flex items-end justify-between gap-4">
            <h2 className="text-lg md:text-3xl font-extrabold text-[#2B1D14]">
              Program Unggulan
            </h2>
            <Link
              href="/program"
              className="inline-flex items-center gap-1 text-xs md:text-sm font-bold text-[#FF6600] hover:underline"
            >
              Semua
              <ArrowRight className="h-3.5 w-3.5 md:h-4 md:w-4" />
            </Link>
          </Reveal>

          <StaggerContainer className="mt-4 md:mt-10 flex overflow-x-auto no-scrollbar snap-x snap-mandatory gap-2.5 -mx-4 px-4 pb-1 md:mx-0 md:px-0 md:pb-0 md:grid md:grid-cols-3 md:gap-6">
            {FLAGSHIP_PROGRAMS.slice(0, 3).map((prog, idx) => (
              <StaggerItem
                key={prog.id}
                className="w-[74vw] max-w-[270px] shrink-0 snap-start md:w-auto md:max-w-none"
              >
                <HoverCard className="group h-full overflow-hidden rounded-xl md:rounded-3xl border border-[#FFCC9F] bg-white transition-all hover:border-[#FF7C36] flex flex-col">
                  <div
                    className={`p-3.5 md:p-6 ${
                      idx === 1
                        ? "bg-[#2B1D14] text-white"
                        : "bg-[#FFE3C7]/60 text-[#2B1D14]"
                    }`}
                  >
                    <div className="flex items-center justify-end">
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[10px] md:text-[11px] font-bold ${
                          idx === 1
                            ? "bg-[#FFB669]/20 text-[#FFB669]"
                            : "bg-[#FFB669]/50 text-[#2B1D14]"
                        }`}
                      >
                        {prog.highlight}
                      </span>
                    </div>
                    <h3 className="mt-2 md:mt-3 text-sm md:text-xl font-semibold md:font-extrabold">
                      {prog.title}
                    </h3>
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-3.5 md:p-6">
                    <p className="text-xs md:text-sm text-[#7A5C45] line-clamp-2">
                      {prog.summary}
                    </p>
                    <Link
                      href="/program"
                      className="mt-3 md:mt-5 inline-flex items-center gap-1 text-xs font-bold text-[#FF6600]"
                    >
                      Detail
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </HoverCard>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* 6. TESTIMONI (Alternating #FFE3C7 Section + #FFFFFF Cards) */}
      <section className="py-6 md:py-18 bg-[#FFE3C7]/55 border-y border-[#FFCC9F]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="flex items-end justify-between md:block md:text-center md:max-w-xl md:mx-auto">
            <h2 className="text-lg md:text-3xl font-extrabold text-[#2B1D14]">
              Kata Kader &amp; Alumni
            </h2>
            <span className="text-[11px] font-semibold text-[#7A5C45] md:hidden">
              Geser →
            </span>
          </Reveal>

          <StaggerContainer className="mt-4 md:mt-10 flex overflow-x-auto no-scrollbar snap-x snap-mandatory gap-2.5 -mx-4 px-4 pb-1 md:mx-0 md:px-0 md:pb-0 md:grid md:grid-cols-3 md:gap-6">
            {TESTIMONIALS.map((t) => (
              <StaggerItem
                key={t.name}
                className="w-[76vw] max-w-[275px] shrink-0 snap-start md:w-auto md:max-w-none"
              >
                <HoverCard className="h-full rounded-xl md:rounded-2xl border border-[#FFCC9F] bg-white p-3.5 md:p-6 flex flex-col justify-between">
                  <div>
                    <Quote className="h-4 w-4 md:h-6 md:w-6 text-[#FFB669] mb-2 md:mb-3" />
                    <p className="text-xs md:text-sm leading-relaxed text-[#7A5C45] line-clamp-2 md:line-clamp-none">
                      &ldquo;{t.quote}&rdquo;
                    </p>
                  </div>
                  <div className="mt-3 md:mt-5 flex items-center gap-2.5 pt-3 md:pt-4 border-t border-[#FFE3C7]">
                    <div className="flex h-7 w-7 md:h-9 md:w-9 items-center justify-center rounded-full bg-[#FFB669]/50 text-[10px] md:text-xs font-extrabold text-[#2B1D14]">
                      {t.name.split(" ").slice(0, 2).map((n) => n[0]).join("")}
                    </div>
                    <div>
                      <div className="text-xs md:text-sm font-bold text-[#2B1D14]">{t.name}</div>
                      <div className="text-[11px] md:text-xs text-[#7A5C45]">{t.role}</div>
                    </div>
                  </div>
                </HoverCard>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* 7. 3 FASE PENGKADERAN (White Section) */}
      <section className="py-6 md:py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="flex items-end justify-between md:block md:text-center md:max-w-xl md:mx-auto">
            <h2 className="text-lg md:text-3xl font-extrabold text-[#2B1D14]">
              3 Fase Pengkaderan
            </h2>
            <span className="text-[11px] font-semibold text-[#7A5C45] md:hidden">
              Geser →
            </span>
          </Reveal>

          <StaggerContainer className="mt-4 md:mt-12 flex overflow-x-auto no-scrollbar snap-x snap-mandatory gap-2.5 -mx-4 px-4 pb-1 md:mx-0 md:px-0 md:pb-0 md:grid lg:grid-cols-3 md:gap-6 items-stretch">
            {KADERISASI_PHASES.map((phase) => (
              <StaggerItem
                key={phase.code}
                className="flex w-[78vw] max-w-[285px] shrink-0 snap-start md:w-auto md:max-w-none"
              >
                <HoverCard
                  className={`relative flex w-full flex-col justify-between rounded-xl md:rounded-3xl p-4 md:p-7 ${
                    phase.featured
                      ? "border-2 border-[#FF6600] bg-[#FFE3C7]/65 text-[#2B1D14] lg:-my-2"
                      : "border border-[#FFCC9F] bg-white text-[#2B1D14] hover:border-[#FF7C36]"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] md:text-xs font-bold text-[#7A5C45]">
                        {phase.transition}
                      </span>
                      {phase.badge && (
                        <span className="rounded-full bg-[#FFB669] px-2.5 py-0.5 text-[10px] md:text-[11px] font-bold text-[#2B1D14]">
                          {phase.badge}
                        </span>
                      )}
                    </div>

                    <h3 className="mt-1.5 md:mt-2 text-lg md:text-2xl font-extrabold text-[#2B1D14]">
                      {phase.title}
                    </h3>
                    <div className="text-[11px] md:text-xs font-medium text-[#7A5C45]">
                      {phase.duration}
                    </div>

                    <p className="mt-2 md:mt-3 text-xs md:text-sm text-[#7A5C45] line-clamp-2">
                      {phase.summary}
                    </p>

                    <ul className="mt-3 md:mt-5 space-y-1.5 md:space-y-2.5">
                      {phase.highlights.map((item) => (
                        <li key={item} className="flex items-center gap-2 text-xs font-medium text-[#2B1D14]">
                          <Check className="h-3.5 w-3.5 md:h-4 md:w-4 shrink-0 text-[#FF6600]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link
                    href={phase.ctaHref}
                    className={`mt-4 md:mt-7 flex min-h-[40px] w-full items-center justify-center rounded-xl px-4 md:px-5 py-2.5 md:py-3 text-xs md:text-sm font-bold transition-colors ${
                      phase.featured
                        ? "bg-[#FF6600] text-[#2B1D14] hover:bg-[#FF7C36]"
                        : "bg-[#FFE3C7] text-[#2B1D14] hover:bg-[#FF6600]"
                    }`}
                  >
                    {phase.ctaLabel}
                  </Link>
                </HoverCard>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* 8. FAQ (Alternating #FFE3C7 Section + #FFFFFF Cards) */}
      <section className="py-6 md:py-18 bg-[#FFE3C7]/55 border-t border-[#FFCC9F]">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Reveal className="md:text-center">
            <h2 className="text-lg md:text-3xl font-extrabold text-[#2B1D14]">
              Pertanyaan Umum
            </h2>
          </Reveal>

          <div className="mt-4 md:mt-10 grid gap-2.5 md:gap-3.5 md:grid-cols-2 items-start">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <motion.div
                  key={item.q}
                  layout
                  className="rounded-xl md:rounded-2xl border border-[#FFCC9F] bg-white overflow-hidden"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex min-h-[44px] w-full items-center justify-between gap-3 px-3.5 py-3 md:px-5 md:py-4 text-left"
                  >
                    <span className="text-xs md:text-sm font-semibold md:font-bold text-[#2B1D14]">
                      {item.q}
                    </span>
                    <motion.span
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={snappySpring}
                      className={`flex h-6 w-6 md:h-7 md:w-7 shrink-0 items-center justify-center rounded-full ${
                        isOpen
                          ? "bg-[#FF6600] text-[#2B1D14]"
                          : "bg-[#FFE3C7] text-[#2B1D14]"
                      }`}
                    >
                      <Plus className="h-3.5 w-3.5 md:h-4 md:w-4" />
                    </motion.span>
                  </button>
                  <AnimatePresence mode="wait" initial={false}>
                    {isOpen && (
                      <motion.div
                        layout
                        initial={{ opacity: 0, y: -6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.22, ease: smoothEase }}
                      >
                        <div className="px-3.5 pb-3.5 md:px-5 md:pb-4 text-xs leading-relaxed text-[#7A5C45] border-t border-[#FFE3C7] pt-2.5">
                          {item.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
