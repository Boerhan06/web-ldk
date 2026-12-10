import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { ArrowLeft, Clock, User } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function ArticleDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = await prisma.article.findUnique({ where: { slug } });
  if (!article) notFound();

  const paragraphs = article.content.split("\n\n").filter(Boolean);

  return (
    <article className="bg-white py-14">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <Link
          href="/syiar"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#FF6600] hover:underline"
        >
          <ArrowLeft className="h-4 w-4" />
          Kembali
        </Link>

        <div className="mt-5 flex flex-wrap items-center gap-3 text-xs font-semibold text-slate-500">
          <span className="rounded-full bg-[#FFB669]/45 px-3 py-1 text-[#2B1D14] font-bold">
            {article.category.replace("_", " ")}
          </span>
          <span className="inline-flex items-center gap-1">
            <User className="h-3.5 w-3.5" />
            {article.authorName}
          </span>
          <span className="inline-flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" />
            {article.readingTime}
          </span>
        </div>

        <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl leading-tight">
          {article.title}
        </h1>

        <div className="mt-8 space-y-5 text-base leading-relaxed text-slate-700">
          {paragraphs.map((p, i) => (
            <p key={i} className="whitespace-pre-line">
              {p}
            </p>
          ))}
        </div>

        <div className="mt-12 rounded-3xl bg-[#2B1D14] p-6 text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="text-base font-extrabold">Diskusi langsung di Kajian RILMI</div>
          <Link
            href="/daftar?type=RILMI"
            className="shrink-0 rounded-xl bg-[#FF6600] px-5 py-2.5 text-xs font-bold text-[#2B1D14] hover:bg-[#FF7C36]"
          >
            Daftar RILMI
          </Link>
        </div>
      </div>
    </article>
  );
}
