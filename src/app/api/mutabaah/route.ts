import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getCurrentUser, calculateMutabaahScore } from "@/lib/auth";

export async function POST(req: Request) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Silakan login terlebih dahulu" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const date = String(body.date || new Date().toISOString().slice(0, 10)).slice(0, 10);
    const payload = {
      sholatWajib: Math.min(5, Math.max(0, Number(body.sholatWajib ?? 5))),
      tilawahHalaman: Math.max(0, Number(body.tilawahHalaman ?? 0)),
      sholatDhuha: Boolean(body.sholatDhuha),
      qiyamulLail: Boolean(body.qiyamulLail),
      dzikirPagiPetang: Boolean(body.dzikirPagiPetang),
      puasaSunnah: Boolean(body.puasaSunnah),
      infaqSedekah: Boolean(body.infaqSedekah),
      kajianMentoring: Boolean(body.kajianMentoring),
    };
    const score = calculateMutabaahScore(payload);

    const log = await prisma.mutabaahLog.upsert({
      where: { userId_date: { userId: user.id, date } },
      update: { ...payload, catatan: body.catatan || null, score },
      create: {
        userId: user.id,
        date,
        ...payload,
        catatan: body.catatan || null,
        score,
      },
    });

    return NextResponse.json({ log });
  } catch (err) {
    console.error("Mutabaah save error:", err);
    return NextResponse.json({ error: "Gagal menyimpan mutaba'ah" }, { status: 500 });
  }
}
