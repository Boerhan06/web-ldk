"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  ShieldCheck,
  LogOut,
  CheckCircle2,
  BookOpenText,
  UsersRound,
  MessageSquareHeart,
  Loader2,
  LayoutDashboard,
  KeyRound,
  Send,
  ChevronDown,
} from "lucide-react";
import { snappySpring, smoothEase } from "@/components/motion/MotionPrimitives";

interface MutabaahLogItem {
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
}

interface MentorNoteItem {
  id: string;
  content: string;
  createdAt: string;
  mentor: { name: string };
}

interface MentoredHalaqah {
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
}

interface UserProfile {
  id: string;
  name: string;
  email: string;
  nim: string | null;
  role: string;
  gender: string;
  jenjang: string;
  prodi: string | null;
  department: string | null;
  halaqah: {
    name: string;
    level: string;
    schedule: string;
    mentor: { name: string };
  } | null;
}

const DEMO_ACCOUNTS = [
  { label: "Kader Ikhwan", email: "kader@elfosa.upi.edu", role: "KADER" },
  { label: "Kader Akhwat", email: "salma@elfosa.upi.edu", role: "KADER" },
  { label: "Mentor Ikhwan", email: "mentor.ikhwan@elfosa.upi.edu", role: "MENTOR" },
  { label: "Mentor Akhwat", email: "mentor.akhwat@elfosa.upi.edu", role: "MENTOR" },
  { label: "Admin BPH", email: "admin@elfosa.upi.edu", role: "ADMIN" },
];

export function MutabaahClient({
  user,
  logs: initialLogs,
  notesReceived,
  mentoredGroups,
}: {
  user: UserProfile | null;
  logs: MutabaahLogItem[];
  notesReceived: MentorNoteItem[];
  mentoredGroups: MentoredHalaqah[];
}) {
  const router = useRouter();
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [authLoading, setAuthLoading] = useState(false);
  const [authError, setAuthError] = useState("");
  const [demoOpen, setDemoOpen] = useState(false);

  const today = new Date().toISOString().slice(0, 10);
  const existingToday = initialLogs.find((l) => l.date === today);

  const [logs, setLogs] = useState<MutabaahLogItem[]>(initialLogs);
  const [form, setForm] = useState({
    date: today,
    sholatWajib: existingToday?.sholatWajib ?? 5,
    tilawahHalaman: existingToday?.tilawahHalaman ?? 2,
    sholatDhuha: existingToday?.sholatDhuha ?? true,
    qiyamulLail: existingToday?.qiyamulLail ?? false,
    dzikirPagiPetang: existingToday?.dzikirPagiPetang ?? true,
    puasaSunnah: existingToday?.puasaSunnah ?? false,
    infaqSedekah: existingToday?.infaqSedekah ?? false,
    kajianMentoring: existingToday?.kajianMentoring ?? false,
    catatan: existingToday?.catatan ?? "",
  });
  const [saving, setSaving] = useState(false);
  const [savedMsg, setSavedMsg] = useState("");

  const [noteTarget, setNoteTarget] = useState("");
  const [noteText, setNoteText] = useState("");
  const [noteSentMsg, setNoteSentMsg] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthLoading(true);
    setAuthError("");
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ identifier, password }),
      });
      const data = await res.json();
      if (!res.ok) setAuthError(data.error || "Login gagal.");
      else router.refresh();
    } catch {
      setAuthError("Koneksi bermasalah.");
    } finally {
      setAuthLoading(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    router.refresh();
  };

  const handleSaveMutabaah = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setSavedMsg("");
    try {
      const res = await fetch("/api/mutabaah", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (res.ok && data.log) {
        setLogs((prev) => {
          const filtered = prev.filter((l) => l.date !== data.log.date);
          return [data.log, ...filtered].sort((a, b) => b.date.localeCompare(a.date));
        });
        setSavedMsg(`Tersimpan • Skor ${data.log.score}/100`);
      }
    } finally {
      setSaving(false);
    }
  };

  const handleSendNote = async (kaderId: string) => {
    if (!noteText.trim()) return;
    const res = await fetch("/api/mentor-notes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ kaderId, content: noteText }),
    });
    if (res.ok) {
      setNoteText("");
      setNoteTarget("");
      setNoteSentMsg("Catatan terkirim.");
      setTimeout(() => setNoteSentMsg(""), 3000);
    }
  };

  // CLEAN CENTERED LOGIN + COLLAPSIBLE DEMO ACCOUNTS
  if (!user) {
    return (
      <div className="mx-auto max-w-md space-y-4">
        <div className="rounded-3xl border border-[#FFCC9F] bg-white p-7 shadow-xs">
          <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFE3C7] text-[#FF6600] mb-4">
            <ShieldCheck className="h-5 w-5" />
          </div>
          <h2 className="text-xl font-extrabold text-[#2B1D14]">Masuk Portal</h2>

          <form onSubmit={handleLogin} className="mt-5 space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1">
                Email / NIM
              </label>
              <input
                required
                type="text"
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                placeholder="email@elfosa.upi.edu"
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-[#E75C16] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1">
                Password
              </label>
              <input
                required
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-[#E75C16] focus:outline-none"
              />
            </div>
            {authError && (
              <div className="rounded-xl bg-red-50 px-3.5 py-2 text-xs font-semibold text-red-700">
                {authError}
              </div>
            )}
            <motion.button
              type="submit"
              disabled={authLoading}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.96 }}
              transition={snappySpring}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#FF6600] px-5 py-3 text-sm font-bold text-[#2B1D14] hover:bg-[#FF7C36] disabled:opacity-60"
            >
              {authLoading && <Loader2 className="h-4 w-4 animate-spin" />}
              Masuk
            </motion.button>
          </form>
        </div>

        {/* Collapsible Demo Accounts */}
        <div className="rounded-2xl border border-[#FFCC9F] bg-[#2B1D14] text-white overflow-hidden">
          <button
            type="button"
            onClick={() => setDemoOpen((p) => !p)}
            aria-expanded={demoOpen}
            className="flex w-full items-center justify-between px-5 py-3.5 text-xs font-bold text-orange-200"
          >
            <span className="inline-flex items-center gap-2">
              <KeyRound className="h-3.5 w-3.5" />
              Akun Demo (Password: elfosa2026)
            </span>
            <ChevronDown
              className={`h-4 w-4 transition-transform ${demoOpen ? "rotate-180" : ""}`}
            />
          </button>
          <AnimatePresence mode="wait" initial={false}>
            {demoOpen && (
              <motion.div
                layout
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2, ease: smoothEase }}
                className="border-t border-white/10"
              >
                <div className="p-3 space-y-1.5">
                  {DEMO_ACCOUNTS.map((acc) => (
                    <button
                      key={acc.email}
                      type="button"
                      onClick={() => {
                        setIdentifier(acc.email);
                        setPassword("elfosa2026");
                      }}
                      className="flex w-full items-center justify-between rounded-xl bg-white/5 px-3.5 py-2 text-left text-xs hover:bg-[#E75C16]/45"
                    >
                      <span className="font-bold text-white">{acc.label}</span>
                      <span className="rounded bg-white/15 px-2 py-0.5 text-[10px] font-bold text-orange-200">
                        {acc.role}
                      </span>
                    </button>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    );
  }

  const avgScore =
    logs.length > 0
      ? Math.round(logs.reduce((acc, l) => acc + l.score, 0) / logs.length)
      : 0;

  return (
    <div className="space-y-5 md:space-y-8">
      {/* Identity Bar */}
      <div className="rounded-xl md:rounded-3xl bg-[#2B1D14] p-4 md:p-6 text-white islamic-lattice flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-[#FFB669]/25 px-2.5 py-0.5 text-[11px] font-bold text-[#FFB669]">
              {user.role}
            </span>
            <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-[11px] font-bold">
              {user.jenjang}
            </span>
            <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-[11px] font-bold text-[#FFE3C7]">
              {user.gender}
            </span>
          </div>
          <h2 className="mt-2 text-xl font-extrabold">{user.name}</h2>
          {user.halaqah && (
            <p className="text-xs text-[#FFE3C7]/80">{user.halaqah.name}</p>
          )}
        </div>

        <div className="flex items-center gap-2.5">
          {user.role === "ADMIN" && (
            <Link
              href="/admin"
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#FF6600] px-4 py-2 text-xs font-bold text-[#2B1D14] hover:bg-[#FF7C36]"
            >
              <LayoutDashboard className="h-3.5 w-3.5" />
              Admin
            </Link>
          )}
          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/20 bg-white/10 px-4 py-2 text-xs font-bold text-white hover:bg-white/20"
          >
            <LogOut className="h-3.5 w-3.5" />
            Keluar
          </button>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid gap-4 md:gap-8 lg:grid-cols-12 items-start">
        <form
          onSubmit={handleSaveMutabaah}
          className="lg:col-span-7 rounded-xl md:rounded-3xl border border-slate-200 bg-white p-4 md:p-6 space-y-4 md:space-y-5"
        >
          <div className="flex items-center justify-between gap-3 border-b border-slate-100 pb-4">
            <h3 className="text-lg font-extrabold text-slate-900">Amalan Yaumiyah</h3>
            <input
              type="date"
              value={form.date}
              onChange={(e) => setForm({ ...form, date: e.target.value })}
              className="rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-bold text-slate-700"
            />
          </div>

          <div>
            <div className="flex items-center justify-between text-xs font-bold text-slate-700 mb-2">
              <span>Sholat Wajib</span>
              <span className="text-[#E75C16]">{form.sholatWajib} / 5</span>
            </div>
            <div className="grid grid-cols-6 gap-2">
              {[0, 1, 2, 3, 4, 5].map((n) => (
                <motion.button
                  key={n}
                  type="button"
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.94 }}
                  transition={snappySpring}
                  onClick={() => setForm({ ...form, sholatWajib: n })}
                  className={`rounded-xl py-2 text-xs font-extrabold ${
                    form.sholatWajib === n
                      ? "bg-[#FF6600] text-[#2B1D14]"
                      : "bg-[#FFE3C7]/60 text-[#7A5C45] hover:bg-[#FFCC9F]/70"
                  }`}
                >
                  {n}
                </motion.button>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between text-xs font-bold text-slate-700 mb-1.5">
              <span className="inline-flex items-center gap-1.5">
                <BookOpenText className="h-3.5 w-3.5 text-[#E75C16]" />
                Tilawah Al-Qur&apos;an
              </span>
              <span className="text-[#E75C16]">{form.tilawahHalaman} Halaman</span>
            </div>
            <input
              type="range"
              min={0}
              max={20}
              value={form.tilawahHalaman}
              onChange={(e) => setForm({ ...form, tilawahHalaman: Number(e.target.value) })}
              className="w-full accent-[#E75C16]"
            />
          </div>

          <div className="grid grid-cols-2 gap-2 md:gap-2.5">
            {[
              { key: "sholatDhuha", label: "Sholat Dhuha" },
              { key: "qiyamulLail", label: "Qiyamul Lail" },
              { key: "dzikirPagiPetang", label: "Dzikir Pagi" },
              { key: "puasaSunnah", label: "Puasa Sunnah" },
              { key: "infaqSedekah", label: "Infaq Harian" },
              { key: "kajianMentoring", label: "Halaqah" },
            ].map((item) => {
              const checked = Boolean(form[item.key as keyof typeof form]);
              return (
                <motion.button
                  key={item.key}
                  type="button"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.96 }}
                  transition={snappySpring}
                  onClick={() => setForm({ ...form, [item.key]: !checked })}
                  className={`flex min-h-[42px] items-center justify-between rounded-xl border px-3 py-2 text-[11px] md:text-xs font-bold transition-colors ${
                    checked
                      ? "border-[#FF6600] bg-[#FFE3C7]/70 text-[#2B1D14]"
                      : "border-[#FFCC9F] bg-white text-[#7A5C45] hover:bg-[#FFE3C7]/35"
                  }`}
                >
                  <span>{item.label}</span>
                  <CheckCircle2
                    className={`h-4 w-4 shrink-0 ${checked ? "text-[#FF6600]" : "text-[#FFCC9F]"}`}
                  />
                </motion.button>
              );
            })}
          </div>

          <input
            type="text"
            value={form.catatan}
            onChange={(e) => setForm({ ...form, catatan: e.target.value })}
            placeholder="Catatan singkat (opsional)..."
            className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-xs focus:border-[#E75C16] focus:outline-none"
          />

          <AnimatePresence mode="wait">
            {savedMsg && (
              <motion.div
                key={savedMsg}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.2, ease: smoothEase }}
                className="rounded-xl bg-orange-50 px-3.5 py-2 text-xs font-bold text-[#A33215]"
              >
                {savedMsg}
              </motion.div>
            )}
          </AnimatePresence>

          <motion.button
            type="submit"
            disabled={saving}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.96 }}
            transition={snappySpring}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#FF6600] px-5 py-3 text-sm font-bold text-[#2B1D14] hover:bg-[#FF7C36] disabled:opacity-60"
          >
            {saving && <Loader2 className="h-4 w-4 animate-spin" />}
            Simpan
          </motion.button>
        </form>

        {/* Right: 7-Day Chart + Notes */}
        <div className="lg:col-span-5 space-y-5">
          <div className="rounded-3xl border border-slate-200 bg-white p-6">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-extrabold text-slate-900">Progres 7 Hari</h3>
              <span className="text-xl font-extrabold text-[#E75C16]">
                {avgScore}
                <span className="text-xs text-slate-400">/100</span>
              </span>
            </div>

            <div className="mt-5 flex items-end justify-between gap-2 h-32">
              {logs
                .slice(0, 7)
                .reverse()
                .map((l) => (
                  <div key={l.id} className="flex-1 flex flex-col items-center gap-1 h-full justify-end">
                    <span className="text-[10px] font-bold text-[#C54716]">{l.score}</span>
                    <div className="w-full max-w-[30px] rounded-t-lg bg-slate-100 h-20 flex items-end overflow-hidden">
                      <motion.div
                        initial={{ height: 0 }}
                        animate={{ height: `${l.score}%` }}
                        transition={{ duration: 0.55, ease: smoothEase }}
                        className="w-full rounded-t-lg bg-gradient-to-t from-[#FF6600] to-[#FFB669]"
                      />
                    </div>
                    <span className="text-[10px] text-slate-400">{l.date.slice(5)}</span>
                  </div>
                ))}
            </div>
          </div>

          <div className="rounded-3xl border border-orange-100 bg-[#FFF8F4] p-5">
            <div className="flex items-center gap-2 text-xs font-extrabold text-[#69200F] mb-3">
              <MessageSquareHeart className="h-4 w-4 text-[#E75C16]" />
              Catatan Mentor
            </div>
            {notesReceived.length === 0 ? (
              <p className="text-xs text-slate-500">Belum ada catatan.</p>
            ) : (
              <div className="space-y-2.5">
                {notesReceived.map((n) => (
                  <div key={n.id} className="rounded-xl bg-white p-3.5 text-xs text-slate-700">
                    <p>&ldquo;{n.content}&rdquo;</p>
                    <div className="mt-1.5 font-bold text-[#C54716]">— {n.mentor.name}</div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mentor Panel */}
      {mentoredGroups.length > 0 && (
        <div className="rounded-3xl border border-orange-200 bg-white p-6 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <UsersRound className="h-5 w-5 text-[#E75C16]" />
              <h3 className="text-lg font-extrabold text-slate-900">
                Halaqah Binaan ({user.gender})
              </h3>
            </div>
            {noteSentMsg && (
              <span className="rounded-full bg-orange-100 px-3 py-1 text-xs font-bold text-[#A33215]">
                {noteSentMsg}
              </span>
            )}
          </div>

          {mentoredGroups.map((group) => (
            <div key={group.id} className="space-y-3">
              <div className="rounded-xl bg-[#FFF8F4] px-4 py-2.5 flex flex-wrap items-center justify-between text-xs">
                <span className="font-extrabold text-[#69200F]">{group.name}</span>
                <span className="text-slate-500">{group.schedule}</span>
              </div>

              <div className="grid gap-3 md:grid-cols-2">
                {group.members.map((member) => {
                  const memberAvg =
                    member.mutabaahLogs.length > 0
                      ? Math.round(
                          member.mutabaahLogs.reduce((a, b) => a + b.score, 0) /
                            member.mutabaahLogs.length
                        )
                      : 0;
                  return (
                    <div key={member.id} className="rounded-2xl border border-slate-200 p-4 space-y-2.5">
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="text-sm font-extrabold text-slate-900">{member.name}</div>
                          <div className="text-[11px] text-slate-500">{member.jenjang}</div>
                        </div>
                        <span className="rounded-lg bg-orange-50 px-2.5 py-1 text-xs font-extrabold text-[#C54716]">
                          {memberAvg}/100
                        </span>
                      </div>

                      {noteTarget === member.id ? (
                        <div className="space-y-2">
                          <input
                            type="text"
                            value={noteText}
                            onChange={(e) => setNoteText(e.target.value)}
                            placeholder="Tulis catatan..."
                            className="w-full rounded-lg border border-slate-200 px-3 py-2 text-xs"
                          />
                          <div className="flex gap-2">
                            <button
                              type="button"
                              onClick={() => handleSendNote(member.id)}
                              className="inline-flex items-center gap-1 rounded-lg bg-[#E75C16] px-3 py-1.5 text-xs font-bold text-white"
                            >
                              <Send className="h-3 w-3" />
                              Kirim
                            </button>
                            <button
                              type="button"
                              onClick={() => setNoteTarget("")}
                              className="rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-bold text-slate-600"
                            >
                              Batal
                            </button>
                          </div>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setNoteTarget(member.id)}
                          className="text-xs font-bold text-[#E75C16] hover:underline"
                        >
                          + Catatan
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
