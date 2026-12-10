import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";

export async function POST(req: Request) {
  const user = await getCurrentUser();
  if (!user || (user.role !== "MENTOR" && user.role !== "ADMIN")) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { kaderId, content } = await req.json();
  if (!kaderId || !content || String(content).trim().length < 5) {
    return NextResponse.json(
      { error: "Catatan pendampingan minimal 5 karakter" },
      { status: 400 }
    );
  }

  const note = await prisma.mentorNote.create({
    data: {
      mentorId: user.id,
      kaderId,
      content: String(content).trim(),
    },
    include: {
      mentor: { select: { name: true } },
    },
  });

  return NextResponse.json({ note }, { status: 201 });
}
