import type { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import { PageHeroHeader } from "@/components/motion/MotionPrimitives";
import { DanusClient } from "@/components/danus/DanusClient";

export const metadata: Metadata = { title: "Bisnis Mandiri (Danus)" };
export const dynamic = "force-dynamic";

export default async function DanusPage() {
  const products = await prisma.danusProduct.findMany({
    where: { inStock: true },
    orderBy: { createdAt: "asc" },
  });

  return (
    <div className="bg-white">
      <PageHeroHeader
        badge="Bisnis Mandiri"
        title="Etalase"
        highlight="Danus Elfosa."
        description="Merchandise, kuliner kajian, buku saku, dan jasa kreatif."
      />
      <section className="py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <DanusClient products={products} />
        </div>
      </section>
    </div>
  );
}
