import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  try {
    const updated = await prisma.resource.update({
      where: { id },
      data: { downloads: { increment: 1 } },
    });
    return NextResponse.json({ fileUrl: updated.fileUrl, downloads: updated.downloads });
  } catch {
    return NextResponse.json({ error: "Dokumen tidak ditemukan" }, { status: 404 });
  }
}
