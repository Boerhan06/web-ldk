"use client";

import React, { useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, UserPlus, Lock, Loader2, Layers } from "lucide-react";
import { OPREC_DEPARTMENTS } from "@/data/elfosa";
import { PageHeroHeader, snappySpring, smoothEase } from "@/components/motion/MotionPrimitives";

const EVENT_TYPES = [
  { value: "OPREC_PENGURUS", label: "Oprec Pengurus", desc: "Pilih 3 departemen" },
  { value: "OPREC", label: "Anggota Baru", desc: "Jenjang Pratama" },
  { value: "RILMI", label: "Kajian RILMI", desc: "Diskusi pekanan" },
  { value: "BASIC", label: "Pelatihan BASIC", desc: "Pratama → Muda" },
  { value: "QURANI", label: "Pembinaan Qur'ani", desc: "Tahsin & tadabur" },
] as const;

type EventType = (typeof EVENT_TYPES)[number]["value"];

function DaftarFormInner() {
  const searchParams = useSearchParams();
  const paramType = searchParams.get("type") as EventType | null;
  const initialType: EventType =
    paramType && EVENT_TYPES.some((e) => e.value === paramType)
      ? paramType
      : "OPREC_PENGURUS";

  const [form, setForm] = useState({
    type: initialType,
    fullName: "",
    nim: "",
    email: "",
    whatsapp: "",
    prodi: "Pendidikan Sistem & Teknologi Informasi",
    angkatan: "2026",
    gender: "IKHWAN" as "IKHWAN" | "AKHWAT",
    deptChoice1: "",
    deptChoice2: "",
    deptChoice3: "",
    motivation: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const isPengurus = form.type === "OPREC_PENGURUS";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (isPengurus) {
      if (!form.deptChoice1 || !form.deptChoice2 || !form.deptChoice3) {
        setError("Wajib memilih 3 departemen (Pilihan 1, 2, dan 3).");
        return;
      }
      const unique = new Set([form.deptChoice1, form.deptChoice2, form.deptChoice3]);
      if (unique.size !== 3) {
        setError("Pilihan 1, 2, dan 3 tidak boleh sama.");
        return;
      }
    }

    setLoading(true);
    try {
      const res = await fetch("/api/registrations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) setError(data.error || "Gagal mendaftar.");
      else setSubmitted(true);
    } catch {
      setError("Koneksi bermasalah.");
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3, ease: smoothEase }}
        className="mx-auto max-w-md rounded-2xl md:rounded-3xl border border-orange-200 bg-orange-50/50 p-6 md:p-8 text-center space-y-4"
      >
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#FF6600] text-[#2B1D14]">
          <CheckCircle2 className="h-6 w-6" />
        </div>
        <h2 className="text-lg md:text-xl font-extrabold text-slate-900">
          Pendaftaran Tercatat
        </h2>
        {isPengurus && (
          <div className="flex flex-wrap items-center justify-center gap-1.5">
            {[form.deptChoice1, form.deptChoice2, form.deptChoice3].map((d, i) => (
              <span
                key={d}
                className="rounded-full bg-white border border-orange-200 px-2.5 py-1 text-[11px] font-bold text-slate-800"
              >
                {i + 1}. {d}
              </span>
            ))}
          </div>
        )}
        <p className="text-xs text-slate-600">
          Tim Kaderisasi segera menghubungi <strong>{form.whatsapp}</strong>.
        </p>
        <motion.button
          type="button"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.96 }}
          transition={snappySpring}
          onClick={() => {
            setSubmitted(false);
            setForm((f) => ({
              ...f,
              fullName: "",
              nim: "",
              email: "",
              whatsapp: "",
              deptChoice1: "",
              deptChoice2: "",
              deptChoice3: "",
              motivation: "",
            }));
          }}
          className="min-h-[42px] rounded-xl bg-[#FF6600] px-5 py-2.5 text-xs font-bold text-[#2B1D14] hover:bg-[#FF7C36]"
        >
          Daftar Lagi
        </motion.button>
      </motion.div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mx-auto max-w-2xl rounded-xl md:rounded-3xl border border-slate-200 bg-white p-4 sm:p-8 space-y-4 md:space-y-5"
    >
      {/* Type Picker */}
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
        {EVENT_TYPES.map((ev) => (
          <motion.button
            key={ev.value}
            type="button"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.96 }}
            transition={snappySpring}
            onClick={() => {
              setError("");
              setForm({ ...form, type: ev.value });
            }}
            className={`min-h-[56px] rounded-xl md:rounded-2xl border p-3 text-left transition-colors ${
              form.type === ev.value
                ? "border-[#FF6600] bg-[#FFE3C7]/75 ring-2 ring-[#FFCC9F]"
                : "border-[#FFCC9F] hover:bg-[#FFE3C7]/35"
            }`}
          >
            <div className="text-xs md:text-sm font-bold md:font-extrabold text-slate-900">
              {ev.label}
            </div>
            <div className="text-[10px] md:text-[11px] text-slate-500">{ev.desc}</div>
          </motion.button>
        ))}
      </div>

      {/* Department 3 Choices (Only for OPREC_PENGURUS) */}
      <AnimatePresence mode="wait">
        {isPengurus && (
          <motion.div
            key="dept-choices"
            layout
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.24, ease: smoothEase }}
            className="rounded-xl md:rounded-2xl border border-[#FFCC9F] bg-[#FFE3C7]/45 p-3.5 md:p-4 space-y-3"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#2B1D14]">
                <Layers className="h-3.5 w-3.5 text-[#FF6600]" />
                Pilihan Departemen (Wajib 3 Berbeda)
              </span>
              <span className="rounded-full bg-[#FFB669] px-2 py-0.5 text-[10px] font-bold text-[#2B1D14]">
                9 Departemen
              </span>
            </div>

            <div className="grid gap-2.5 sm:grid-cols-3">
              {[
                { key: "deptChoice1" as const, label: "Pilihan 1 *" },
                { key: "deptChoice2" as const, label: "Pilihan 2 *" },
                { key: "deptChoice3" as const, label: "Pilihan 3 *" },
              ].map((slot) => {
                const otherSelected = [
                  form.deptChoice1,
                  form.deptChoice2,
                  form.deptChoice3,
                ].filter((val, idx) => {
                  const keys = ["deptChoice1", "deptChoice2", "deptChoice3"];
                  return keys[idx] !== slot.key && val !== "";
                });

                return (
                  <div key={slot.key}>
                    <label className="block text-[11px] font-bold text-slate-600 mb-1">
                      {slot.label}
                    </label>
                    <select
                      required
                      value={form[slot.key]}
                      onChange={(e) => {
                        setError("");
                        setForm({ ...form, [slot.key]: e.target.value });
                      }}
                      className="w-full min-h-[42px] rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-800 focus:border-[#EA7D15] focus:outline-none"
                    >
                      <option value="">-- Pilih --</option>
                      {OPREC_DEPARTMENTS.map((dept) => {
                        const taken = otherSelected.includes(dept);
                        return (
                          <option key={dept} value={dept} disabled={taken}>
                            {dept}
                            {taken ? " (Dipilih)" : ""}
                          </option>
                        );
                      })}
                    </select>
                  </div>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Biodata */}
      <div className="grid gap-3 md:gap-4 sm:grid-cols-2">
        <div>
          <label className="block text-xs font-bold text-slate-600 mb-1">Nama Lengkap *</label>
          <input
            required
            type="text"
            value={form.fullName}
            onChange={(e) => setForm({ ...form, fullName: e.target.value })}
            placeholder="Nama lengkap"
            className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-[#EA7D15] focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-bold text-slate-600 mb-1">NIM *</label>
          <input
            required
            type="text"
            value={form.nim}
            onChange={(e) => setForm({ ...form, nim: e.target.value })}
            placeholder="260xxxx"
            className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-[#EA7D15] focus:outline-none"
          />
        </div>
      </div>

      <div className="grid gap-3 md:gap-4 sm:grid-cols-2">
        <div>
          <label className="block text-xs font-bold text-slate-600 mb-1">Email *</label>
          <input
            required
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="email@upi.edu"
            className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-[#EA7D15] focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-bold text-slate-600 mb-1">WhatsApp *</label>
          <input
            required
            type="tel"
            value={form.whatsapp}
            onChange={(e) => setForm({ ...form, whatsapp: e.target.value })}
            placeholder="08xxxxxxxxxx"
            className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-[#EA7D15] focus:outline-none"
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 md:gap-4 sm:grid-cols-3">
        <div className="col-span-2 sm:col-span-1">
          <label className="block text-xs font-bold text-slate-600 mb-1">Prodi *</label>
          <select
            value={form.prodi}
            onChange={(e) => setForm({ ...form, prodi: e.target.value })}
            className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-xs md:text-sm bg-white focus:border-[#EA7D15] focus:outline-none"
          >
            <option>Pendidikan Sistem &amp; Teknologi Informasi</option>
            <option>PGSD UPI Purwakarta</option>
            <option>PGPAUD UPI Purwakarta</option>
            <option>Sistem Telekomunikasi</option>
            <option>Mekatronika &amp; Kecerdasan Buatan</option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-bold text-slate-600 mb-1">Angkatan *</label>
          <select
            value={form.angkatan}
            onChange={(e) => setForm({ ...form, angkatan: e.target.value })}
            className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-xs md:text-sm bg-white focus:border-[#EA7D15] focus:outline-none"
          >
            <option value="2026">2026</option>
            <option value="2025">2025</option>
            <option value="2024">2024</option>
            <option value="2023">2023</option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-bold text-slate-600 mb-1">Halaqah *</label>
          <select
            value={form.gender}
            onChange={(e) =>
              setForm({ ...form, gender: e.target.value as "IKHWAN" | "AKHWAT" })
            }
            className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-xs md:text-sm bg-white focus:border-[#EA7D15] focus:outline-none"
          >
            <option value="IKHWAN">Ikhwan</option>
            <option value="AKHWAT">Akhwat</option>
          </select>
        </div>
      </div>

      <div>
        <label className="block text-xs font-bold text-slate-600 mb-1">Motivasi (Opsional)</label>
        <textarea
          rows={2}
          value={form.motivation}
          onChange={(e) => setForm({ ...form, motivation: e.target.value })}
          placeholder="Alasan memilih departemen / harapan..."
          className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-[#EA7D15] focus:outline-none"
        />
      </div>

      <AnimatePresence mode="wait">
        {error && (
          <motion.div
            key={error}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.2 }}
            className="rounded-xl bg-red-50 px-3.5 py-2.5 text-xs font-semibold text-red-700"
          >
            {error}
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        type="submit"
        disabled={loading}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.96 }}
        transition={snappySpring}
        className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-[#FF6600] px-5 py-3 text-sm font-bold text-[#2B1D14] hover:bg-[#FF7C36] disabled:opacity-60"
      >
        {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <UserPlus className="h-4 w-4" />}
        {loading ? "Mengirim..." : "Kirim"}
      </motion.button>

      <div className="flex items-center justify-center gap-1.5 text-[11px] text-[#7A5C45]">
        <Lock className="h-3.5 w-3.5 text-[#FF6600]" />
        Data hanya untuk koordinasi internal Elfosa.
      </div>
    </form>
  );
}

export default function DaftarPage() {
  return (
    <div className="bg-white">
      <PageHeroHeader
        badge="Pendaftaran"
        title="Oprec Pengurus &"
        highlight="Event 2026."
        description="Daftar pengurus (pilih 3 departemen berbeda), anggota baru, atau agenda Elfosa."
      />
      <section className="py-6 md:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Suspense fallback={<div className="text-center py-10 text-xs text-slate-500">Memuat...</div>}>
            <DaftarFormInner />
          </Suspense>
        </div>
      </section>
    </div>
  );
}
