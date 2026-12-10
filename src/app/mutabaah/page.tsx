import type { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import { PageHeroHeader } from "@/components/motion/MotionPrimitives";
import { MutabaahClient } from "@/components/mutabaah/MutabaahClient";

export const metadata: Metadata = { title: "Portal Mutaba'ah" };
export const dynamic = "force-dynamic";

export default async function MutabaahPage() {
  const user = await getCurrentUser();

  let logs: {
    id: string;
    date: string;
    sholatWajib: number;
    tilawahHalaman: number;
    sholatDhuha: boolean;
    qiyamulLail: boolean;
    dzikirPagiPetang: boolean;
    puasaSunnah: boolean;
    infaqSedekah: boolean;
    kajianMentoring: boolean;
    catatan: string | null;
    score: number;
  }[] = [];

  let notesReceived: {
    id: string;
    content: string;
    createdAt: string;
    mentor: { name: string };
  }[] = [];

  let mentoredGroups: {
    id: string;
    name: string;
    gender: string;
    level: string;
    schedule: string;
    members: {
      id: string;
      name: string;
      nim: string | null;
      jenjang: string;
      prodi: string | null;
      mutabaahLogs: { date: string; score: number; tilawahHalaman: number }[];
    }[];
  }[] = [];

  if (user) {
    logs = await prisma.mutabaahLog.findMany({
      where: { userId: user.id },
      orderBy: { date: "desc" },
      take: 14,
    });

    const rawNotes = await prisma.mentorNote.findMany({
      where: { kaderId: user.id },
      include: { mentor: { select: { name: true } } },
      orderBy: { createdAt: "desc" },
      take: 5,
    });
    notesReceived = rawNotes.map((n) => ({
      id: n.id,
      content: n.content,
      createdAt: n.createdAt.toISOString(),
      mentor: n.mentor,
    }));

    if (user.role === "MENTOR" || user.role === "ADMIN") {
      mentoredGroups = await prisma.halaqah.findMany({
        where: user.role === "MENTOR" ? { mentorId: user.id, gender: user.gender } : {},
        include: {
          members: {
            select: {
              id: true,
              name: true,
              nim: true,
              jenjang: true,
              prodi: true,
              mutabaahLogs: {
                orderBy: { date: "desc" },
                take: 7,
                select: { date: true, score: true, tilawahHalaman: true },
              },
            },
          },
        },
      });
    }
  }

  return (
    <div className="bg-white">
      <PageHeroHeader
        badge="Portal Kader"
        title="Mutaba'ah"
        highlight="Digital."
        description="Catat Amalan Yaumiyah harian dan pantau progres halaqah."
      />
      <section className="py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <MutabaahClient
            user={user}
            logs={logs}
            notesReceived={notesReceived}
            mentoredGroups={mentoredGroups}
          />
        </div>
      </section>
    </div>
  );
}
