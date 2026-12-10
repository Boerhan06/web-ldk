import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";

const donationSchema = z.object({
  campaignId: z.string().min(1),
  donorName: z.string().min(2, "Nama donatur wajib diisi"),
  isAnonymous: z.boolean().optional(),
  email: z.string().email().optional().or(z.literal("")),
  whatsapp: z.string().optional(),
  amount: z.number().int().min(10000, "Minimal donasi Rp10.000"),
  paymentMethod: z.string().default("Transfer BSI / QRIS"),
  note: z.string().optional(),
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = donationSchema.safeParse({
      ...body,
      amount: Number(body.amount),
    });
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Data donasi tidak valid" },
        { status: 400 }
      );
    }

    const created = await prisma.donation.create({
      data: {
        campaignId: parsed.data.campaignId,
        donorName: parsed.data.isAnonymous ? "Hamba Allah" : parsed.data.donorName,
        isAnonymous: Boolean(parsed.data.isAnonymous),
        email: parsed.data.email || null,
        whatsapp: parsed.data.whatsapp || null,
        amount: parsed.data.amount,
        paymentMethod: parsed.data.paymentMethod,
        note: parsed.data.note || null,
        status: "PENDING",
      },
    });

    return NextResponse.json({ donation: created }, { status: 201 });
  } catch (err) {
    console.error("Donation POST error:", err);
    return NextResponse.json({ error: "Gagal mengirim konfirmasi donasi" }, { status: 500 });
  }
}

export async function PATCH(req: Request) {
  const user = await getCurrentUser();
  if (!user || user.role !== "ADMIN") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id, status } = await req.json();
  if (!id || !["VERIFIED", "REJECTED"].includes(status)) {
    return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
  }

  const existing = await prisma.donation.findUnique({ where: { id } });
  if (!existing) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  const updated = await prisma.donation.update({
    where: { id },
    data: { status },
  });

  // If newly verified, increment campaign collectedAmount
  if (existing.status !== "VERIFIED" && status === "VERIFIED") {
    await prisma.donationCampaign.update({
      where: { id: existing.campaignId },
      data: { collectedAmount: { increment: existing.amount } },
    });
  }

  return NextResponse.json({ donation: updated });
}
