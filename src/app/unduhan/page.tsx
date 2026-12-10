import type { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import { PageHeroHeader } from "@/components/motion/MotionPrimitives";
import { UnduhanClient } from "@/components/unduhan/UnduhanClient";

export const metadata: Metadata = { title: "Pusat Unduhan" };
export const dynamic = "force-dynamic";

export default async function UnduhanPage() {
  const resources = await prisma.resource.findMany({
    where: { isPublic: true },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="bg-white">
      <PageHeroHeader
        badge="Resource Hub"
        title="Pusat"
        highlight="Unduhan."
        description="Kurikulum 2026, e-modul tajwid, materi RILMI, dan SOP organisasi."
      />
      <section className="py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <UnduhanClient initialResources={resources} />
        </div>
      </section>
    </div>
  );
}
