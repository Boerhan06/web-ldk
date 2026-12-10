import type { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import { PageHeroHeader } from "@/components/motion/MotionPrimitives";
import { AdminClient } from "@/components/admin/AdminClient";

export const metadata: Metadata = { title: "Dashboard Admin" };
export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const user = await getCurrentUser();
  const isAdmin = Boolean(user && user.role === "ADMIN");

  if (!isAdmin) {
    return (
      <div className="bg-white">
        <PageHeroHeader
          badge="Pengurus 2026"
          title="Dashboard"
          highlight="Admin."
          description="Kelola pendaftar, verifikasi donasi, dan publikasi syiar."
        />
        <section className="py-12">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <AdminClient
              isAdmin={false}
              adminName=""
              registrations={[]}
              donations={[]}
              users={[]}
            />
          </div>
        </section>
      </div>
    );
  }

  const [regsRaw, donsRaw, usersRaw] = await Promise.all([
    prisma.registration.findMany({ orderBy: { createdAt: "desc" } }),
    prisma.donation.findMany({
      include: { campaign: { select: { title: true } } },
      orderBy: { createdAt: "desc" },
    }),
    prisma.user.findMany({
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        gender: true,
        jenjang: true,
        department: true,
      },
      orderBy: { createdAt: "asc" },
    }),
  ]);

  return (
    <div className="bg-white">
      <PageHeroHeader
        badge="Pengurus 2026"
        title="Dashboard"
        highlight="Admin."
        description="Kelola pendaftar, verifikasi donasi, dan publikasi syiar."
      />
      <section className="py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AdminClient
            isAdmin={true}
            adminName={user!.name}
            registrations={regsRaw.map((r) => ({
              ...r,
              createdAt: r.createdAt.toISOString(),
            }))}
            donations={donsRaw.map((d) => ({
              ...d,
              createdAt: d.createdAt.toISOString(),
            }))}
            users={usersRaw}
          />
        </div>
      </section>
    </div>
  );
}
