import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";

export async function POST(req: Request) {
  const user = await getCurrentUser();
  if (!user || user.role !== "ADMIN") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { title, excerpt, content, category, authorName, readingTime } =
      await req.json();

    if (!title || !excerpt || !content) {
      return NextResponse.json(
        { error: "Judul, ringkasan, dan isi artikel wajib diisi" },
        { status: 400 }
      );
    }

    const baseSlug = String(title)
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, "")
      .trim()
      .replace(/\s+/g, "-");
    const slug = `${baseSlug}-${Date.now().toString().slice(-4)}`;

    const article = await prisma.article.create({
      data: {
        slug,
        title: String(title).trim(),
        excerpt: String(excerpt).trim(),
        content: String(content).trim(),
        category: ["TADABUR", "TANYA_JAWAB", "OPINI"].includes(category)
          ? category
          : "TADABUR",
        authorName: authorName || user.name,
        readingTime: readingTime || "4 menit",
        published: true,
      },
    });

    return NextResponse.json({ article }, { status: 201 });
  } catch (err) {
    console.error("Create article error:", err);
    return NextResponse.json({ error: "Gagal menerbitkan artikel" }, { status: 500 });
  }
}
