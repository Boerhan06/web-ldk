import type { Metadata } from "next";
import Link from "next/link";
import { Heart, Shield, BarChart3, UsersRound, Scale, CheckCircle2, Building2 } from "lucide-react";
import { ORG_INFO, STRUCTURE_2026 } from "@/data/elfosa";
import {
  PageHeroHeader,
  Reveal,
  StaggerContainer,
  StaggerItem,
  HoverCard,
} from "@/components/motion/MotionPrimitives";

export const metadata: Metadata = { title: "Profil & Struktur 2026" };

export default function ProfilPage() {
  return (
    <div className="bg-white text-[#2B1D14]">
      <PageHeroHeader
        badge={`Sejak ${ORG_INFO.foundedYear}`}
        title="Profil &"
        highlight="Struktur 2026."
        description="Visi pergerakan, struktur pengurus, dan tata kelola LDK Fokus Salam."
      />

      <section className="py-6 md:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-3 md:gap-8 lg:grid-cols-12 items-stretch">
            <Reveal className="lg:col-span-7 rounded-xl md:rounded-3xl border border-[#FFCC9F] bg-[#FFE3C7]/45 p-4 md:p-8">
              <div className="inline-flex h-9 w-9 md:h-10 md:w-10 items-center justify-center rounded-xl bg-[#FFB669] text-[#2B1D14] mb-3 md:mb-4">
                <Heart className="h-4 w-4 md:h-5 md:w-5" />
              </div>
              <h2 className="text-lg md:text-2xl font-extrabold text-[#2B1D14]">Visi &amp; Nilai</h2>
              <p className="mt-1.5 md:mt-2 text-xs md:text-sm text-[#7A5C45]">
                Ruang tumbuh bersama yang hangat tanpa menghakimi proses hijrah.
              </p>
              <div className="mt-4 md:mt-6 grid grid-cols-2 gap-2 md:gap-3">
                {[
                  "Spiritual & intelektual",
                  "Rumah memanusiakan",
                  "Kolaborasi lintas UKM",
                  "Transparan bagi mitra",
                ].map((point) => (
                  <div key={point} className="flex items-center gap-1.5 text-[11px] md:text-xs font-semibold text-[#2B1D14]">
                    <CheckCircle2 className="h-3.5 w-3.5 md:h-4 md:w-4 shrink-0 text-[#FF6600]" />
                    <span>{point}</span>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal
              delay={0.08}
              className="lg:col-span-5 rounded-xl md:rounded-3xl bg-[#2B1D14] p-4 md:p-8 text-white islamic-lattice flex flex-col justify-between gap-4 md:gap-6"
            >
              <div className="space-y-3 md:space-y-4">
                <span className="text-[11px] md:text-xs font-bold uppercase tracking-wider text-[#FFB669]">
                  Tata Kelola 2026
                </span>
                <div className="flex items-start gap-2.5 md:gap-3">
                  <BarChart3 className="mt-0.5 h-4 w-4 md:h-5 md:w-5 shrink-0 text-[#FFB669]" />
                  <div>
                    <div className="text-xs md:text-sm font-bold">Pemetaan Kepanitiaan</div>
                    <p className="text-[11px] md:text-xs text-[#FFE3C7]/80">
                      Pemerataan peran 59 pengurus berbasis data.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5 md:gap-3">
                  <Shield className="mt-0.5 h-4 w-4 md:h-5 md:w-5 shrink-0 text-[#FFB669]" />
                  <div>
                    <div className="text-xs md:text-sm font-bold">Kode Etik Profesional</div>
                    <p className="text-[11px] md:text-xs text-[#FFE3C7]/80">
                      Halaqah terpisah dan interaksi ikhwan-akhwat terjaga.
                    </p>
                  </div>
                </div>
              </div>
              <Link
                href="/unduhan"
                className="inline-flex min-h-[40px] w-fit items-center rounded-xl bg-[#FF6600] px-4 py-2 text-xs font-bold text-[#2B1D14] hover:bg-[#FF7C36]"
              >
                Unduh SOP
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="py-6 md:py-16 bg-[#FFE3C7]/55 border-y border-[#FFCC9F]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-7 md:space-y-12">
          <Reveal className="rounded-xl md:rounded-3xl border border-[#FFCC9F] bg-white p-4 md:p-7">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <div className="flex h-8 w-8 md:h-10 md:w-10 items-center justify-center rounded-xl bg-[#FFB669]/45 text-[#2B1D14]">
                  <Scale className="h-4 w-4 md:h-5 md:w-5" />
                </div>
                <h3 className="text-sm md:text-lg font-extrabold text-[#2B1D14]">
                  {STRUCTURE_2026.dpo.title}
                </h3>
              </div>
              <span className="rounded-full bg-[#FFB669]/50 px-2.5 py-0.5 text-[11px] md:text-xs font-bold text-[#2B1D14]">
                7 Anggota
              </span>
            </div>
            <div className="mt-3.5 md:mt-5 flex overflow-x-auto no-scrollbar gap-2 md:flex-wrap">
              {STRUCTURE_2026.dpo.members.map((m) => (
                <span
                  key={m}
                  className="shrink-0 rounded-lg md:rounded-xl border border-[#FFCC9F] bg-[#FFE3C7]/50 px-3 py-1.5 md:px-3.5 md:py-2 text-[11px] md:text-xs font-semibold text-[#2B1D14] whitespace-nowrap"
                >
                  {m}
                </span>
              ))}
            </div>
          </Reveal>

          <div>
            <div className="mb-3 md:mb-5 flex items-center gap-2">
              <UsersRound className="h-4 w-4 md:h-5 md:w-5 text-[#FF6600]" />
              <h3 className="text-base md:text-lg font-extrabold text-[#2B1D14]">
                Badan Pengurus Harian
              </h3>
            </div>
            <StaggerContainer className="grid grid-cols-2 gap-2.5 md:gap-4 lg:grid-cols-4">
              {STRUCTURE_2026.bph.map((person) => (
                <StaggerItem key={person.role}>
                  <HoverCard
                    className={`h-full rounded-xl md:rounded-2xl p-3.5 md:p-5 ${
                      person.highlight
                        ? "border-2 border-[#FF6600] bg-[#FFE3C7] text-[#2B1D14]"
                        : "border border-[#FFCC9F] bg-white text-[#2B1D14]"
                    }`}
                  >
                    <div className="text-[10px] md:text-[11px] font-bold uppercase tracking-wider text-[#7A5C45]">
                      {person.role}
                    </div>
                    <div className="mt-1 text-sm md:text-base font-semibold md:font-extrabold leading-snug">
                      {person.name}
                    </div>
                    <div className="mt-1 text-[11px] md:text-xs text-[#7A5C45]">
                      {person.prodi}
                    </div>
                  </HoverCard>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>

          <div>
            <div className="mb-3 md:mb-5 flex items-center gap-2">
              <Building2 className="h-4 w-4 md:h-5 md:w-5 text-[#FF6600]" />
              <h3 className="text-base md:text-lg font-extrabold text-[#2B1D14]">
                5 Departemen Operasional
              </h3>
            </div>
            <StaggerContainer className="grid grid-cols-2 gap-2.5 md:gap-4 lg:grid-cols-3">
              {STRUCTURE_2026.departments.map((dept) => (
                <StaggerItem key={dept.name}>
                  <HoverCard className="h-full rounded-xl md:rounded-2xl border border-[#FFCC9F] bg-white p-3.5 md:p-5">
                    <div className="flex flex-wrap items-center justify-between gap-1">
                      <h4 className="text-xs md:text-sm font-semibold md:font-extrabold text-[#2B1D14]">
                        {dept.name}
                      </h4>
                      <span className="rounded-full bg-[#FFB669]/50 px-2 py-0.5 text-[10px] md:text-xs font-bold text-[#2B1D14]">
                        {dept.membersCount}
                      </span>
                    </div>
                    <p className="mt-1.5 md:mt-2 text-[11px] md:text-xs leading-relaxed text-[#7A5C45] line-clamp-2">
                      {dept.focus}
                    </p>
                  </HoverCard>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </div>
      </section>
    </div>
  );
}
