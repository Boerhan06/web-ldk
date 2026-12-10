import type { Metadata } from "next";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { BookOpenText, Clock, ArrowRight, MessageCircleQuestion } from "lucide-react";
import { PageHeroHeader, Reveal, HoverCard } from "@/components/motion/MotionPrimitives";

export const metadata: Metadata = { title: "Ruang Syiar" };
export const dynamic = "force-dynamic";

const CATEGORY_LABELS: Record<string, string> = {
  TADABUR: "Tadabur",
  TANYA_JAWAB: "Tanya-Jawab",
  OPINI: "Kultur",
};

export default async function SyiarPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const sp = await searchParams;
  const activeCat = sp.category || "ALL";

  const articles = await prisma.article.findMany({
    where: {
      published: true,
      ...(activeCat !== "ALL" ? { category: activeCat } : {}),
    },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="bg-white">
      <PageHeroHeader
        badge="Ruang Syiar"
        title="Tadabur &"
        highlight="Tanya-Jawab."
        description="Refleksi Al-Qur'an, logika beragama, dan fikih keseharian mahasiswa."
      />

      <section className="py-6 md:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex overflow-x-auto no-scrollbar gap-2 mb-5 md:mb-8">
            {[
              { key: "ALL", label: "Semua" },
              { key: "TADABUR", label: "Tadabur" },
              { key: "TANYA_JAWAB", label: "Tanya-Jawab" },
              { key: "OPINI", label: "Kultur" },
            ].map((tab) => (
              <Link
                key={tab.key}
                href={tab.key === "ALL" ? "/syiar" : `/syiar?category=${tab.key}`}
                className={`shrink-0 rounded-full px-3.5 py-2 text-xs font-bold transition-colors ${
                  activeCat === tab.key
                    ? "bg-[#FF6600] text-[#2B1D14]"
                    : "bg-[#FFE3C7]/60 text-[#7A5C45] hover:bg-[#FFCC9F]/70 hover:text-[#2B1D14]"
                }`}
              >
                {tab.label}
              </Link>
            ))}
          </div>

          <div className="grid gap-3 md:gap-5 md:grid-cols-2">
            {articles.map((article) => (
              <Reveal key={article.id}>
                <HoverCard className="group flex h-full flex-col justify-between rounded-xl md:rounded-3xl border border-[#FFCC9F] bg-white p-3.5 md:p-6 hover:border-[#FF7C36]">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#FFB669]/45 px-2.5 py-0.5 text-[11px] md:text-xs font-bold text-[#2B1D14]">
                        {article.category === "TANYA_JAWAB" ? (
                          <MessageCircleQuestion className="h-3 w-3 md:h-3.5 md:w-3.5" />
                        ) : (
                          <BookOpenText className="h-3 w-3 md:h-3.5 md:w-3.5" />
                        )}
                        {CATEGORY_LABELS[article.category] || article.category}
                      </span>
                      <span className="inline-flex items-center gap-1 text-[11px] md:text-xs text-slate-400">
                        <Clock className="h-3 w-3 md:h-3.5 md:w-3.5" />
                        {article.readingTime}
                      </span>
                    </div>

                    <Link href={`/syiar/${article.slug}`}>
                      <h2 className="mt-2.5 md:mt-4 text-sm md:text-lg font-semibold md:font-extrabold text-[#2B1D14] group-hover:text-[#FF6600] transition-colors leading-snug">
                        {article.title}
                      </h2>
                    </Link>

                    <p className="mt-1.5 md:mt-2 text-xs leading-relaxed text-[#7A5C45] line-clamp-2">
                      {article.excerpt}
                    </p>
                  </div>

                  <div className="mt-3.5 md:mt-5 flex items-center justify-between border-t border-[#FFE3C7] pt-3 md:pt-4">
                    <span className="text-[11px] md:text-xs font-semibold text-[#7A5C45]">
                      {article.authorName}
                    </span>
                    <Link
                      href={`/syiar/${article.slug}`}
                      className="inline-flex items-center gap-1 text-xs font-bold text-[#FF6600]"
                    >
                      Baca
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </HoverCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
