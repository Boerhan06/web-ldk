import type { Metadata } from "next";
import Link from "next/link";
import { Check, BookOpenText, UsersRound, ClipboardCheck, Compass, HandHeart } from "lucide-react";
import { KADERISASI_JENJANG, KADERISASI_PHASES } from "@/data/elfosa";
import {
  PageHeroHeader,
  Reveal,
  StaggerContainer,
  StaggerItem,
  HoverCard,
} from "@/components/motion/MotionPrimitives";

export const metadata: Metadata = { title: "Kurikulum Pengkaderan 2026" };

const QURANI_LEVELS = [
  { level: "Level 1", title: "Dasar Huruf", desc: "Pengenalan huruf dan makhraj tanpa canggung." },
  { level: "Level 2", title: "Tajwid Praktis", desc: "Kelancaran bacaan dan hukum tajwid mingguan." },
  { level: "Level 3", title: "Tadabur Ayat", desc: "Refleksi makna ayat untuk kehidupan mahasiswa." },
];

export default function PengkaderanPage() {
  return (
    <div className="bg-white text-[#2B1D14]">
      <PageHeroHeader
        badge="Kurikulum 2026"
        title="Peta Jalan"
        highlight="Pengkaderan."
        description="4 jenjang terstruktur, 3 fase transisi, dan pembinaan Qur'ani adaptif."
      />

      <section className="py-6 md:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <h2 className="text-lg md:text-2xl font-extrabold text-[#2B1D14]">4 Jenjang Kader</h2>
          </Reveal>
          <StaggerContainer className="mt-4 md:mt-8 grid grid-cols-2 gap-2.5 md:gap-5 lg:grid-cols-4">
            {KADERISASI_JENJANG.map((j) => (
              <StaggerItem key={j.name}>
                <HoverCard className="h-full rounded-xl md:rounded-2xl border border-[#FFCC9F] bg-[#FFE3C7]/35 p-3.5 md:p-6">
                  <span className="text-lg md:text-2xl font-extrabold text-[#FFB669]">{j.step}</span>
                  <h3 className="mt-2 md:mt-3 text-sm md:text-lg font-semibold md:font-extrabold text-[#2B1D14]">
                    {j.name}
                  </h3>
                  <p className="mt-1 md:mt-1.5 text-[11px] md:text-xs leading-relaxed text-[#7A5C45] line-clamp-2">
                    {j.desc}
                  </p>
                </HoverCard>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      <section className="py-6 md:py-16 bg-[#FFE3C7]/55 border-y border-[#FFCC9F]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="flex items-end justify-between md:block md:text-center">
            <h2 className="text-lg md:text-3xl font-extrabold text-[#2B1D14]">
              BASIC → NEXT → RISE
            </h2>
            <span className="text-[11px] font-semibold text-[#7A5C45] md:hidden">Geser →</span>
          </Reveal>

          <StaggerContainer className="mt-4 md:mt-10 flex overflow-x-auto no-scrollbar snap-x snap-mandatory gap-2.5 -mx-4 px-4 pb-1 md:mx-0 md:px-0 md:pb-0 md:grid lg:grid-cols-3 md:gap-6">
            {KADERISASI_PHASES.map((phase) => (
              <StaggerItem
                key={phase.code}
                className="flex w-[78vw] max-w-[285px] shrink-0 snap-start md:w-auto md:max-w-none"
              >
                <HoverCard
                  className={`flex w-full flex-col justify-between rounded-xl md:rounded-3xl p-4 md:p-7 ${
                    phase.featured
                      ? "border-2 border-[#FF6600] bg-white text-[#2B1D14]"
                      : "border border-[#FFCC9F] bg-white text-[#2B1D14]"
                  }`}
                >
                  <div>
                    <div className="text-[11px] md:text-xs font-bold text-[#7A5C45]">
                      {phase.transition}
                    </div>
                    <h3 className="mt-1 md:mt-1.5 text-lg md:text-2xl font-extrabold text-[#2B1D14]">
                      {phase.title}
                    </h3>
                    <div className="text-[11px] md:text-xs text-[#7A5C45]">
                      {phase.duration}
                    </div>
                    <p className="mt-2 md:mt-3 text-xs md:text-sm text-[#7A5C45] line-clamp-2">
                      {phase.summary}
                    </p>
                    <ul className="mt-3 md:mt-5 space-y-1.5 md:space-y-2">
                      {phase.highlights.map((h) => (
                        <li key={h} className="flex items-center gap-2 text-xs font-medium text-[#2B1D14]">
                          <Check className="h-3.5 w-3.5 md:h-4 md:w-4 shrink-0 text-[#FF6600]" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link
                    href={phase.ctaHref}
                    className={`mt-4 md:mt-7 flex min-h-[40px] w-full items-center justify-center rounded-xl px-4 md:px-5 py-2.5 md:py-3 text-xs md:text-sm font-bold ${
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

      <section className="py-6 md:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-5 md:gap-10 lg:grid-cols-12 items-center">
            <Reveal className="lg:col-span-5 space-y-2.5 md:space-y-4">
              <div className="inline-flex h-9 w-9 md:h-10 md:w-10 items-center justify-center rounded-xl bg-[#FFB669]/50 text-[#2B1D14]">
                <BookOpenText className="h-4 w-4 md:h-5 md:w-5" />
              </div>
              <h2 className="text-lg md:text-2xl font-extrabold text-[#2B1D14]">
                Mentoring Qur&apos;ani Adaptif
              </h2>
              <p className="text-xs md:text-sm text-[#7A5C45]">
                Halaqah terpisah ikhwan-akhwat sesuai level kemampuan dan ritme kuliah.
              </p>
              <div className="flex flex-wrap gap-2.5 pt-1">
                <Link
                  href="/mutabaah"
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-[#FF6600] px-4 md:px-5 py-2 text-xs md:text-sm font-bold text-[#2B1D14] hover:bg-[#FF7C36]"
                >
                  <ClipboardCheck className="h-4 w-4" />
                  Mutaba&apos;ah
                </Link>
                <Link
                  href="/unduhan"
                  className="inline-flex min-h-[40px] items-center rounded-xl border border-[#FFCC9F] px-4 md:px-5 py-2 text-xs md:text-sm font-bold text-[#2B1D14] hover:bg-[#FFE3C7]"
                >
                  Unduh Modul
                </Link>
              </div>
            </Reveal>

            <StaggerContainer className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-2.5 md:gap-4">
              {QURANI_LEVELS.map((q, idx) => (
                <StaggerItem key={q.title}>
                  <div className="h-full rounded-xl md:rounded-2xl border border-[#FFCC9F] bg-[#FFE3C7]/35 p-3.5 md:p-5">
                    <div className="mb-2 md:mb-3 flex h-8 w-8 md:h-9 md:w-9 items-center justify-center rounded-xl bg-[#FFB669]/50 text-[#2B1D14]">
                      {idx === 0 && <Compass className="h-4 w-4" />}
                      {idx === 1 && <UsersRound className="h-4 w-4" />}
                      {idx === 2 && <HandHeart className="h-4 w-4" />}
                    </div>
                    <span className="text-[10px] md:text-[11px] font-bold text-[#7A5C45]">{q.level}</span>
                    <h3 className="mt-0.5 text-sm md:text-base font-semibold md:font-extrabold text-[#2B1D14]">
                      {q.title}
                    </h3>
                    <p className="mt-1 text-[11px] md:text-xs text-[#7A5C45] line-clamp-2">{q.desc}</p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </div>
      </section>
    </div>
  );
}
