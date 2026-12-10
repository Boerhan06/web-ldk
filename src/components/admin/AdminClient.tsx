"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  UsersRound,
  HandHeart,
  FilePlus2,
  FileDown,
  CheckCircle2,
  XCircle,
  Loader2,
  ShieldAlert,
  BookOpenText,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { SlidingTabs, snappySpring, smoothEase } from "@/components/motion/MotionPrimitives";

interface RegItem {
  id: string;
  type: string;
  fullName: string;
  nim: string;
  email: string;
  whatsapp: string;
  prodi: string;
  angkatan: string;
  gender: string;
  deptChoice1: string | null;
  deptChoice2: string | null;
  deptChoice3: string | null;
  status: string;
  createdAt: string;
}

interface DonItem {
  id: string;
  donorName: string;
  amount: number;
  paymentMethod: string;
  note: string | null;
  status: string;
  createdAt: string;
  campaign: { title: string };
}

interface UserItem {
  id: string;
  name: string;
  email: string;
  role: string;
  gender: string;
  jenjang: string;
  department: string | null;
}

function formatRp(n: number) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(n);
}

export function AdminClient({
  isAdmin,
  adminName,
  registrations: initialRegs,
  donations: initialDons,
  users,
}: {
  isAdmin: boolean;
  adminName: string;
  registrations: RegItem[];
  donations: DonItem[];
  users: UserItem[];
}) {
  const router = useRouter();
  const [tab, setTab] = useState<"OPREC" | "DONASI" | "ARTIKEL" | "KADER">("OPREC");
  const [regs, setRegs] = useState(initialRegs);
  const [dons, setDons] = useState(initialDons);

  const [art, setArt] = useState({
    title: "",
    category: "TADABUR",
    excerpt: "",
    content: "",
    readingTime: "4 menit",
  });
  const [artLoading, setArtLoading] = useState(false);
  const [artMsg, setArtMsg] = useState("");

  if (!isAdmin) {
    return (
      <div className="mx-auto max-w-md rounded-2xl md:rounded-3xl border border-amber-200 bg-amber-50/70 p-6 md:p-8 text-center space-y-3">
        <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-amber-100 text-amber-700">
          <ShieldAlert className="h-5 w-5" />
        </div>
        <h2 className="text-base md:text-lg font-extrabold text-slate-900">Akses Khusus Admin</h2>
        <p className="text-xs text-slate-600">
          Masuk dengan akun Admin BPH di halaman Portal Kader.
        </p>
        <Link
          href="/mutabaah"
          className="inline-flex min-h-[42px] items-center rounded-xl bg-[#FF6600] px-5 py-2.5 text-xs font-bold text-[#2B1D14] hover:bg-[#FF7C36]"
        >
          Masuk
        </Link>
      </div>
    );
  }

  const updateRegStatus = async (id: string, status: string) => {
    const res = await fetch("/api/registrations", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status }),
    });
    if (res.ok) {
      setRegs((prev) => prev.map((r) => (r.id === id ? { ...r, status } : r)));
    }
  };

  const exportRegsCsv = () => {
    const headers = [
      "Jenis",
      "Nama",
      "NIM",
      "Email",
      "WhatsApp",
      "Prodi",
      "Angkatan",
      "Gender",
      "Pilihan 1",
      "Pilihan 2",
      "Pilihan 3",
      "Status",
    ];
    const rows = regs.map((r) => [
      r.type,
      `"${r.fullName}"`,
      r.nim,
      r.email,
      r.whatsapp,
      `"${r.prodi}"`,
      r.angkatan,
      r.gender,
      `"${r.deptChoice1 || ""}"`,
      `"${r.deptChoice2 || ""}"`,
      `"${r.deptChoice3 || ""}"`,
      r.status,
    ]);
    const csv = [headers.join(","), ...rows.map((row) => row.join(","))].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "pendaftar-elfosa-2026.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  const verifyDonation = async (id: string, status: "VERIFIED" | "REJECTED") => {
    const res = await fetch("/api/donations", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status }),
    });
    if (res.ok) {
      setDons((prev) => prev.map((d) => (d.id === id ? { ...d, status } : d)));
      router.refresh();
    }
  };

  const handlePublishArticle = async (e: React.FormEvent) => {
    e.preventDefault();
    setArtLoading(true);
    setArtMsg("");
    try {
      const res = await fetch("/api/articles", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...art, authorName: adminName }),
      });
      if (res.ok) {
        setArt({ title: "", category: "TADABUR", excerpt: "", content: "", readingTime: "4 menit" });
        setArtMsg("Artikel diterbitkan.");
      } else {
        const data = await res.json();
        setArtMsg(data.error || "Gagal menerbitkan.");
      }
    } finally {
      setArtLoading(false);
    }
  };

  return (
    <div className="space-y-5 md:space-y-8">
      {/* Compact 2-col Stats */}
      <div className="grid grid-cols-2 gap-2.5 md:gap-4 sm:grid-cols-4">
        <div className="rounded-xl md:rounded-2xl border border-[#FFCC9F] bg-white p-3 md:p-4">
          <div className="text-[11px] md:text-xs font-bold text-[#7A5C45]">Pendaftar</div>
          <div className="mt-0.5 text-xl md:text-2xl font-extrabold text-[#2B1D14]">{regs.length}</div>
        </div>
        <div className="rounded-xl md:rounded-2xl border border-[#FFCC9F] bg-[#FFE3C7]/45 p-3 md:p-4">
          <div className="text-[11px] md:text-xs font-bold text-[#7A5C45]">Menunggu</div>
          <div className="mt-0.5 text-xl md:text-2xl font-extrabold text-[#FF6600]">
            {dons.filter((d) => d.status === "PENDING").length}
          </div>
        </div>
        <div className="rounded-xl md:rounded-2xl border border-[#FFCC9F] bg-white p-3 md:p-4">
          <div className="text-[11px] md:text-xs font-bold text-[#7A5C45]">Terverifikasi</div>
          <div className="mt-0.5 text-xl md:text-2xl font-extrabold text-[#2B1D14]">
            {dons.filter((d) => d.status === "VERIFIED").length}
          </div>
        </div>
        <div className="rounded-xl md:rounded-2xl border border-[#FFCC9F] bg-white p-3 md:p-4">
          <div className="text-[11px] md:text-xs font-bold text-[#7A5C45]">Akun Kader</div>
          <div className="mt-0.5 text-xl md:text-2xl font-extrabold text-[#2B1D14]">{users.length}</div>
        </div>
      </div>

      {/* Sliding Tabs */}
      <div className="overflow-x-auto no-scrollbar border-b border-slate-200 pb-3 md:pb-4 -mx-4 px-4 md:mx-0 md:px-0">
        <SlidingTabs
          layoutId="admin-dashboard-tabs"
          active={tab}
          onChange={setTab}
          className="flex-nowrap md:flex-wrap"
          tabs={[
            { key: "OPREC", label: "Pendaftar", icon: <UsersRound className="h-3.5 w-3.5" /> },
            { key: "DONASI", label: "Donasi", icon: <HandHeart className="h-3.5 w-3.5" /> },
            { key: "ARTIKEL", label: "Artikel", icon: <FilePlus2 className="h-3.5 w-3.5" /> },
            { key: "KADER", label: "Akun", icon: <BookOpenText className="h-3.5 w-3.5" /> },
          ]}
        />
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={tab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.22, ease: smoothEase }}
        >
          {tab === "OPREC" && (
            <div className="rounded-xl md:rounded-3xl border border-slate-200 bg-white p-3.5 md:p-6 space-y-3.5 md:space-y-4">
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-sm md:text-base font-extrabold text-slate-900">Data Pendaftar</h3>
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.96 }}
                  transition={snappySpring}
                  onClick={exportRegsCsv}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-[#FF6600] px-3.5 py-2 text-xs font-bold text-[#2B1D14] hover:bg-[#FF7C36]"
                >
                  <FileDown className="h-3.5 w-3.5" />
                  Export CSV
                </motion.button>
              </div>

              {/* Mobile Stacked List (< md) */}
              <div className="space-y-2.5 md:hidden">
                {regs.map((r) => (
                  <div
                    key={r.id}
                    className="rounded-xl border border-slate-100 bg-slate-50/70 p-3 flex items-center justify-between gap-2.5"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span className="rounded-full bg-orange-100 px-2 py-0.5 text-[10px] font-bold text-[#C54716]">
                          {r.type}
                        </span>
                        <span className="text-xs font-bold text-slate-900 truncate">
                          {r.fullName}
                        </span>
                      </div>
                      <div className="mt-1 text-[11px] text-slate-500">
                        {r.nim} • {r.whatsapp}
                      </div>
                      {r.deptChoice1 && (
                        <div className="mt-1 text-[10px] font-semibold text-[#A33215] truncate">
                          1. {r.deptChoice1} • 2. {r.deptChoice2} • 3. {r.deptChoice3}
                        </div>
                      )}
                    </div>
                    <select
                      value={r.status}
                      onChange={(e) => updateRegStatus(r.id, e.target.value)}
                      className="min-h-[38px] shrink-0 rounded-lg border border-slate-200 bg-white px-2 py-1 text-[11px] font-bold text-slate-700"
                    >
                      <option value="PENDING">PENDING</option>
                      <option value="CONTACTED">CONTACTED</option>
                      <option value="APPROVED">APPROVED</option>
                    </select>
                  </div>
                ))}
              </div>

              {/* Desktop Table (md+) */}
              <div className="hidden md:block overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-slate-200 uppercase text-slate-500">
                      <th className="py-3 pr-3">Event</th>
                      <th className="py-3 pr-3">Nama</th>
                      <th className="py-3 pr-3">Prodi / Pilihan Dept</th>
                      <th className="py-3 pr-3">WhatsApp</th>
                      <th className="py-3">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {regs.map((r) => (
                      <tr key={r.id}>
                        <td className="py-3 pr-3">
                          <span className="rounded-full bg-orange-50 px-2.5 py-0.5 font-bold text-[#C54716]">
                            {r.type}
                          </span>
                        </td>
                        <td className="py-3 pr-3">
                          <div className="font-bold text-slate-900">{r.fullName}</div>
                          <div className="text-slate-400">{r.nim}</div>
                        </td>
                        <td className="py-3 pr-3">
                          <div>{r.prodi}</div>
                          {r.deptChoice1 && (
                            <div className="mt-1 flex flex-wrap gap-1">
                              {[r.deptChoice1, r.deptChoice2, r.deptChoice3].map((d, idx) => (
                                <span
                                  key={`${r.id}-${idx}`}
                                  className="rounded bg-[#FFF8F4] border border-orange-100 px-1.5 py-0.5 text-[10px] font-bold text-[#A33215]"
                                >
                                  {idx + 1}. {d}
                                </span>
                              ))}
                            </div>
                          )}
                        </td>
                        <td className="py-3 pr-3 font-mono">{r.whatsapp}</td>
                        <td className="py-3">
                          <select
                            value={r.status}
                            onChange={(e) => updateRegStatus(r.id, e.target.value)}
                            className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 font-bold text-slate-700"
                          >
                            <option value="PENDING">PENDING</option>
                            <option value="CONTACTED">CONTACTED</option>
                            <option value="APPROVED">APPROVED</option>
                          </select>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {tab === "DONASI" && (
            <div className="rounded-xl md:rounded-3xl border border-slate-200 bg-white p-3.5 md:p-6 space-y-3.5 md:space-y-4">
              <h3 className="text-sm md:text-base font-extrabold text-slate-900">Verifikasi Donasi</h3>

              {/* Mobile Stacked List (< md) */}
              <div className="space-y-2.5 md:hidden">
                {dons.map((d) => (
                  <div
                    key={d.id}
                    className="rounded-xl border border-slate-100 bg-slate-50/70 p-3 space-y-2"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="text-xs font-bold text-slate-900">{d.donorName}</div>
                        <div className="text-[11px] text-slate-500 line-clamp-1">
                          {d.campaign.title}
                        </div>
                      </div>
                      <span className="shrink-0 text-xs font-extrabold text-[#C54716]">
                        {formatRp(d.amount)}
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                          d.status === "VERIFIED"
                            ? "bg-orange-100 text-[#A33215]"
                            : d.status === "REJECTED"
                            ? "bg-red-100 text-red-700"
                            : "bg-amber-100 text-amber-800"
                        }`}
                      >
                        {d.status}
                      </span>
                      {d.status === "PENDING" && (
                        <div className="flex gap-1.5">
                          <button
                            type="button"
                            onClick={() => verifyDonation(d.id, "VERIFIED")}
                            className="inline-flex min-h-[36px] items-center gap-1 rounded-lg bg-[#FF6600] px-3 py-1 text-[11px] font-bold text-[#2B1D14] hover:bg-[#FF7C36]"
                          >
                            <CheckCircle2 className="h-3.5 w-3.5" />
                            Verifikasi
                          </button>
                          <button
                            type="button"
                            onClick={() => verifyDonation(d.id, "REJECTED")}
                            className="inline-flex min-h-[36px] items-center gap-1 rounded-lg bg-red-50 px-2.5 py-1 text-[11px] font-bold text-red-700"
                          >
                            <XCircle className="h-3.5 w-3.5" />
                            Tolak
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Desktop Table (md+) */}
              <div className="hidden md:block overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-slate-200 uppercase text-slate-500">
                      <th className="py-3 pr-3">Donatur</th>
                      <th className="py-3 pr-3">Program</th>
                      <th className="py-3 pr-3">Nominal</th>
                      <th className="py-3 pr-3">Status</th>
                      <th className="py-3 text-right">Aksi</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {dons.map((d) => (
                      <tr key={d.id}>
                        <td className="py-3 pr-3 font-bold text-slate-900">{d.donorName}</td>
                        <td className="py-3 pr-3 max-w-xs">{d.campaign.title}</td>
                        <td className="py-3 pr-3 font-extrabold text-[#C54716]">
                          {formatRp(d.amount)}
                        </td>
                        <td className="py-3 pr-3">
                          <span
                            className={`rounded-full px-2.5 py-0.5 font-bold ${
                              d.status === "VERIFIED"
                                ? "bg-orange-100 text-[#A33215]"
                                : d.status === "REJECTED"
                                ? "bg-red-100 text-red-700"
                                : "bg-amber-100 text-amber-800"
                            }`}
                          >
                            {d.status}
                          </span>
                        </td>
                        <td className="py-3 text-right">
                          {d.status === "PENDING" ? (
                            <div className="inline-flex gap-1.5">
                              <button
                                type="button"
                                onClick={() => verifyDonation(d.id, "VERIFIED")}
                                className="inline-flex items-center gap-1 rounded-lg bg-[#FF6600] px-3 py-1.5 font-bold text-[#2B1D14] hover:bg-[#FF7C36]"
                              >
                                <CheckCircle2 className="h-3.5 w-3.5" />
                                Verifikasi
                              </button>
                              <button
                                type="button"
                                onClick={() => verifyDonation(d.id, "REJECTED")}
                                className="inline-flex items-center gap-1 rounded-lg bg-red-50 px-3 py-1.5 font-bold text-red-700"
                              >
                                <XCircle className="h-3.5 w-3.5" />
                                Tolak
                              </button>
                            </div>
                          ) : (
                            <span className="text-slate-400">Selesai</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {tab === "ARTIKEL" && (
            <form
              onSubmit={handlePublishArticle}
              className="max-w-xl rounded-xl md:rounded-3xl border border-slate-200 bg-white p-4 md:p-6 space-y-3.5"
            >
              <h3 className="text-sm md:text-base font-extrabold text-slate-900">Artikel Baru</h3>
              <input
                required
                type="text"
                value={art.title}
                onChange={(e) => setArt({ ...art, title: e.target.value })}
                placeholder="Judul artikel *"
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
              />
              <div className="grid grid-cols-2 gap-3">
                <select
                  value={art.category}
                  onChange={(e) => setArt({ ...art, category: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-xs md:text-sm"
                >
                  <option value="TADABUR">Tadabur</option>
                  <option value="TANYA_JAWAB">Tanya-Jawab</option>
                  <option value="OPINI">Kultur</option>
                </select>
                <input
                  type="text"
                  value={art.readingTime}
                  onChange={(e) => setArt({ ...art, readingTime: e.target.value })}
                  placeholder="4 menit"
                  className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-xs md:text-sm"
                />
              </div>
              <textarea
                required
                rows={2}
                value={art.excerpt}
                onChange={(e) => setArt({ ...art, excerpt: e.target.value })}
                placeholder="Ringkasan singkat *"
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
              />
              <textarea
                required
                rows={5}
                value={art.content}
                onChange={(e) => setArt({ ...art, content: e.target.value })}
                placeholder="Isi artikel *"
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
              />
              {artMsg && (
                <div className="rounded-xl bg-orange-50 px-3.5 py-2 text-xs font-bold text-[#A33215]">
                  {artMsg}
                </div>
              )}
              <motion.button
                type="submit"
                disabled={artLoading}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.96 }}
                transition={snappySpring}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-[#FF6600] px-5 py-2.5 text-xs md:text-sm font-bold text-[#2B1D14] hover:bg-[#FF7C36]"
              >
                {artLoading && <Loader2 className="h-4 w-4 animate-spin" />}
                Terbitkan
              </motion.button>
            </form>
          )}

          {tab === "KADER" && (
            <div className="rounded-xl md:rounded-3xl border border-slate-200 bg-white p-3.5 md:p-6">
              <h3 className="text-sm md:text-base font-extrabold text-slate-900 mb-3 md:mb-4">
                Akun Portal
              </h3>
              <div className="grid grid-cols-2 gap-2.5 md:gap-3 lg:grid-cols-3">
                {users.map((u) => (
                  <div key={u.id} className="rounded-xl md:rounded-2xl border border-slate-200 p-3 md:p-4">
                    <div className="flex items-center justify-between gap-1">
                      <span className="rounded-full bg-orange-50 px-2 py-0.5 text-[9px] md:text-[10px] font-bold text-[#C54716]">
                        {u.role}
                      </span>
                      <span className="text-[10px] md:text-[11px] font-bold text-slate-400">
                        {u.jenjang}
                      </span>
                    </div>
                    <div className="mt-1.5 text-xs md:text-sm font-bold md:font-extrabold text-slate-900 truncate">
                      {u.name}
                    </div>
                    <div className="text-[11px] md:text-xs text-slate-500 truncate">{u.email}</div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
