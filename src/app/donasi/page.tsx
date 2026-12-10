import type { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import { PageHeroHeader } from "@/components/motion/MotionPrimitives";
import { DonasiClient } from "@/components/donasi/DonasiClient";

export const metadata: Metadata = { title: "Donasi & Transparansi" };
export const dynamic = "force-dynamic";

export default async function DonasiPage() {
  const campaignsRaw = await prisma.donationCampaign.findMany({
    where: { active: true },
    include: {
      distributions: { orderBy: { date: "desc" } },
      donations: {
        where: { status: "VERIFIED" },
        orderBy: { createdAt: "desc" },
        take: 5,
      },
    },
    orderBy: { createdAt: "asc" },
  });

  const campaigns = campaignsRaw.map((c) => ({
    ...c,
    donations: c.donations.map((d) => ({
      id: d.id,
      donorName: d.donorName,
      amount: d.amount,
      note: d.note,
      createdAt: d.createdAt.toISOString(),
    })),
  }));

  return (
    <div className="bg-white">
      <PageHeroHeader
        badge="Aksi Sosial"
        title="Donasi &"
        highlight="Transparansi."
        description="Wakaf Al-Qur'an, pengabdian RISE, KKD, dan santunan anak yatim."
      />
      <section className="py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <DonasiClient campaigns={campaigns} />
        </div>
      </section>
    </div>
  );
}
