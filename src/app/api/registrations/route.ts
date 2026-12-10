import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import { OPREC_DEPARTMENTS } from "@/data/elfosa";

const departmentEnum = z.enum(OPREC_DEPARTMENTS);

const registrationSchema = z
  .object({
    type: z.enum(["OPREC_PENGURUS", "OPREC", "RILMI", "BASIC", "QURANI"]),
    fullName: z.string().min(3, "Nama minimal 3 karakter"),
    nim: z.string().min(5, "NIM tidak valid"),
    email: z.string().email("Format email tidak valid"),
    whatsapp: z.string().min(9, "Nomor WhatsApp tidak valid"),
    prodi: z.string().min(2, "Program studi wajib diisi"),
    angkatan: z.string().min(4, "Angkatan wajib diisi"),
    gender: z.enum(["IKHWAN", "AKHWAT"]),
    deptChoice1: departmentEnum.optional().or(z.literal("")),
    deptChoice2: departmentEnum.optional().or(z.literal("")),
    deptChoice3: departmentEnum.optional().or(z.literal("")),
    motivation: z.string().optional(),
  })
  .superRefine((data, ctx) => {
    if (data.type === "OPREC_PENGURUS") {
      if (!data.deptChoice1 || !data.deptChoice2 || !data.deptChoice3) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: "Wajib memilih 3 departemen (Pilihan 1, 2, dan 3).",
        });
        return;
      }
      const unique = new Set([data.deptChoice1, data.deptChoice2, data.deptChoice3]);
      if (unique.size !== 3) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: "Pilihan 1, 2, dan 3 tidak boleh sama.",
        });
      }
    }
  });

export async function GET() {
  const user = await getCurrentUser();
  if (!user || user.role !== "ADMIN") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const list = await prisma.registration.findMany({
    orderBy: { createdAt: "desc" },
  });
  return NextResponse.json({ registrations: list });
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = registrationSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Data tidak valid" },
        { status: 400 }
      );
    }

    const isPengurus = parsed.data.type === "OPREC_PENGURUS";
    const created = await prisma.registration.create({
      data: {
        type: parsed.data.type,
        fullName: parsed.data.fullName,
        nim: parsed.data.nim,
        email: parsed.data.email,
        whatsapp: parsed.data.whatsapp,
        prodi: parsed.data.prodi,
        angkatan: parsed.data.angkatan,
        gender: parsed.data.gender,
        deptChoice1: isPengurus ? parsed.data.deptChoice1 || null : null,
        deptChoice2: isPengurus ? parsed.data.deptChoice2 || null : null,
        deptChoice3: isPengurus ? parsed.data.deptChoice3 || null : null,
        motivation: parsed.data.motivation || null,
      },
    });

    return NextResponse.json({ registration: created }, { status: 201 });
  } catch (err) {
    console.error("Registration error:", err);
    return NextResponse.json({ error: "Gagal menyimpan pendaftaran" }, { status: 500 });
  }
}

export async function PATCH(req: Request) {
  const user = await getCurrentUser();
  if (!user || user.role !== "ADMIN") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const { id, status } = await req.json();
  if (!id || !["PENDING", "APPROVED", "CONTACTED"].includes(status)) {
    return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
  }
  const updated = await prisma.registration.update({
    where: { id },
    data: { status },
  });
  return NextResponse.json({ registration: updated });
}
