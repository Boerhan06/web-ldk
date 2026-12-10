"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  HandHeart,
  Copy,
  Check,
  CheckCircle2,
  Loader2,
  Building,
  X,
} from "lucide-react";
import { ORG_INFO } from "@/data/elfosa";
import { HoverCard, Reveal, snappySpring, smoothEase } from "@/components/motion/MotionPrimitives";

interface Campaign {
  id: string;
  slug: string;
  title: string;
  description: string;
  targetAmount: number;
  collectedAmount: number;
  category: string;
  distributions: {
    id: string;
    title: string;
    amount: number;
    date: string;
    recipients: string;
    note: string | null;
  }[];
  donations: {
    id: string;
    donorName: string;
    amount: number;
    note: string | null;
    createdAt: string;
  }[];
}

function formatRp(n: number) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(n);
}

export function DonasiClient({ campaigns }: { campaigns: Campaign[] }) {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedCampaignId, setSelectedCampaignId] = useState(campaigns[0]?.id || "");
  const [copied, setCopied] = useState(false);
  const [form, setForm] = useState({
    donorName: "",
    isAnonymous: false,
    whatsapp: "",
    amount: "100000",
    paymentMethod: "Transfer BSI",
    note: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setModalOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const openModal = (campaignId: string) => {
    setSelectedCampaignId(campaignId);
    setSuccess(false);
    setError("");
    setModalOpen(true);
  };

  const copyRekening = () => {
    navigator.clipboard.writeText(ORG_INFO.bankInfo.accountNumber.replace(/\s+/g, ""));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/donations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          campaignId: selectedCampaignId,
          ...form,
          amount: Number(form.amount),
        }),
      });
      const data = await res.json();
      if (!res.ok) setError(data.error || "Gagal mengirim konfirmasi.");
      else setSuccess(true);
    } catch {
      setError("Koneksi bermasalah.");
    } finally {
      setLoading(false);
    }
  };

  const allDistributions = campaigns.flatMap((c) =>
    c.distributions.map((d) => ({ ...d, campaignTitle: c.title }))
  );

  return (
    <div className="space-y-6 md:space-y-14">
      {/* Compact Bank Bar */}
      <div className="rounded-xl md:rounded-2xl bg-[#2B1D14] p-3.5 md:px-6 md:py-4 text-white flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 islamic-lattice">
        <div className="flex items-center gap-2.5">
          <Building className="h-4 w-4 md:h-5 md:w-5 text-[#FFB669] shrink-0" />
          <div className="text-xs md:text-sm">
            <span className="text-[#FFE3C7]">{ORG_INFO.bankInfo.bankName}</span>{" "}
            <span className="font-mono font-extrabold tracking-wide ml-1">
              {ORG_INFO.bankInfo.accountNumber}
            </span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <motion.button
            type="button"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.96 }}
            transition={snappySpring}
            onClick={copyRekening}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-white/15 px-3.5 py-2 text-xs font-bold text-white hover:bg-white/25"
          >
            <AnimatePresence mode="wait" initial={false}>
              {copied ? (
                <motion.span
                  key="check"
                  initial={{ scale: 0.6, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.6, opacity: 0 }}
                  transition={{ duration: 0.15 }}
                >
                  <Check className="h-3.5 w-3.5 text-[#FFB669]" />
                </motion.span>
              ) : (
                <motion.span
                  key="copy"
                  initial={{ scale: 0.6, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.6, opacity: 0 }}
                  transition={{ duration: 0.15 }}
                >
                  <Copy className="h-3.5 w-3.5" />
                </motion.span>
              )}
            </AnimatePresence>
            {copied ? "Disalin" : "Salin"}
          </motion.button>
          <motion.button
            type="button"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.96 }}
            transition={snappySpring}
            onClick={() => openModal(campaigns[0]?.id || "")}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-[#FF6600] px-4 py-2 text-xs font-bold text-[#2B1D14] hover:bg-[#FF7C36]"
          >
            <HandHeart className="h-3.5 w-3.5" />
            Konfirmasi
          </motion.button>
        </div>
      </div>

      {/* Campaign Cards */}
      <div className="grid gap-3 md:gap-6 md:grid-cols-2">
        {campaigns.map((camp) => {
          const pct = Math.min(100, Math.round((camp.collectedAmount / camp.targetAmount) * 100));
          return (
            <Reveal key={camp.id}>
              <HoverCard className="flex h-full flex-col justify-between rounded-xl md:rounded-3xl border border-[#FFCC9F] bg-white p-3.5 md:p-6 hover:border-[#FF7C36]">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-[#FFB669]/45 px-2.5 py-0.5 text-[11px] md:text-xs font-bold text-[#2B1D14]">
                      {camp.category}
                    </span>
                    <span className="text-xs font-extrabold text-[#FF6600]">{pct}%</span>
                  </div>
                  <h3 className="mt-2 md:mt-3 text-sm md:text-lg font-semibold md:font-extrabold text-[#2B1D14]">
                    {camp.title}
                  </h3>

                  <div className="mt-3 md:mt-4">
                    <div className="h-2 w-full overflow-hidden rounded-full bg-[#FFE3C7]">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${pct}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.85, ease: smoothEase }}
                        className="h-full rounded-full bg-gradient-to-r from-[#FF7C36] to-[#FF6600]"
                      />
                    </div>
                    <div className="mt-1.5 md:mt-2 flex items-center justify-between text-[11px] md:text-xs">
                      <span className="font-extrabold text-[#2B1D14]">
                        {formatRp(camp.collectedAmount)}
                      </span>
                      <span className="text-[#7A5C45]">Target {formatRp(camp.targetAmount)}</span>
                    </div>
                  </div>
                </div>

                <div className="mt-3.5 md:mt-5 flex justify-end md:block">
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.96 }}
                    transition={snappySpring}
                    onClick={() => openModal(camp.id)}
                    className="inline-flex md:flex min-h-[40px] md:w-full items-center justify-center gap-1.5 rounded-xl bg-[#FF6600] px-5 md:px-4 py-2 md:py-2.5 text-xs font-bold text-[#2B1D14] hover:bg-[#FF7C36]"
                  >
                    <HandHeart className="h-3.5 w-3.5 md:h-4 md:w-4" />
                    Donasi
                  </motion.button>
                </div>
              </HoverCard>
            </Reveal>
          );
        })}
      </div>

      {/* Transparency Report */}
      <Reveal className="rounded-xl md:rounded-3xl border border-[#FFCC9F] bg-white p-3.5 md:p-8">
        <div className="flex items-center justify-between gap-2 mb-3.5 md:mb-5">
          <h3 className="text-base md:text-lg font-extrabold text-[#2B1D14]">
            Laporan Penyaluran
          </h3>
          <span className="rounded-full bg-[#FFB669]/45 px-2.5 py-0.5 text-[11px] md:text-xs font-bold text-[#2B1D14]">
            Transparan
          </span>
        </div>

        <div className="space-y-2.5 md:hidden">
          {allDistributions.map((d) => (
            <div
              key={d.id}
              className="rounded-xl border border-[#FFCC9F] bg-[#FFE3C7]/40 p-3 space-y-1"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="text-xs font-semibold text-[#2B1D14] leading-snug">
                  {d.title}
                </div>
                <span className="shrink-0 text-xs font-extrabold text-[#FF6600]">
                  {formatRp(d.amount)}
                </span>
              </div>
              <div className="text-[11px] text-[#7A5C45] line-clamp-1">
                {d.date} • {d.recipients}
              </div>
            </div>
          ))}
        </div>

        <div className="hidden md:block overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-[#FFCC9F] uppercase text-[#7A5C45]">
                <th className="py-3 pr-4">Tanggal</th>
                <th className="py-3 pr-4">Program</th>
                <th className="py-3 pr-4">Penerima</th>
                <th className="py-3 text-right">Nominal</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#FFE3C7]">
              {allDistributions.map((d) => (
                <tr key={d.id}>
                  <td className="py-3.5 pr-4 font-mono text-[#7A5C45] whitespace-nowrap">{d.date}</td>
                  <td className="py-3.5 pr-4 font-bold text-[#2B1D14]">{d.title}</td>
                  <td className="py-3.5 pr-4 text-[#7A5C45]">{d.recipients}</td>
                  <td className="py-3.5 text-right font-extrabold text-[#FF6600] whitespace-nowrap">
                    {formatRp(d.amount)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Reveal>

      {/* Bottom Sheet on Mobile, Centered Modal on Desktop */}
      <AnimatePresence mode="wait">
        {modalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: smoothEase }}
            onClick={() => setModalOpen(false)}
            className="fixed inset-0 z-50 flex items-end md:items-center justify-center bg-slate-950/50 p-0 md:p-4 backdrop-blur-xs"
          >
            <motion.div
              initial={{ opacity: 0, y: 48, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 36, scale: 0.98 }}
              transition={snappySpring}
              onClick={(e) => e.stopPropagation()}
              className="w-full md:max-w-lg max-h-[90vh] overflow-y-auto rounded-t-2xl md:rounded-3xl bg-white p-5 sm:p-7 shadow-2xl"
            >
              {/* Mobile Bottom Sheet Handle */}
              <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-slate-300 md:hidden" />

              <div className="flex items-center justify-between mb-4">
                <h3 className="text-base md:text-lg font-extrabold text-slate-900">
                  Konfirmasi Donasi
                </h3>
                <button
                  type="button"
                  aria-label="Tutup"
                  onClick={() => setModalOpen(false)}
                  className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {success ? (
                <div className="py-6 text-center space-y-3">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#FFE3C7] text-[#FF6600]">
                    <CheckCircle2 className="h-6 w-6" />
                  </div>
                  <div className="text-base font-extrabold text-[#2B1D14]">Donasi Tercatat</div>
                  <p className="text-xs text-[#7A5C45]">
                    Menunggu verifikasi Bendahara Umum untuk {formatRp(Number(form.amount))}.
                  </p>
                  <button
                    type="button"
                    onClick={() => setModalOpen(false)}
                    className="min-h-[42px] rounded-xl bg-[#FF6600] px-6 py-2.5 text-xs font-bold text-[#2B1D14] hover:bg-[#FF7C36]"
                  >
                    Selesai
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-3.5">
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">Program</label>
                    <select
                      value={selectedCampaignId}
                      onChange={(e) => setSelectedCampaignId(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm"
                    >
                      {campaigns.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.title}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-bold text-slate-600 mb-1">Nama *</label>
                      <input
                        required
                        type="text"
                        value={form.donorName}
                        onChange={(e) => setForm({ ...form, donorName: e.target.value })}
                        placeholder="Nama donatur"
                        className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-600 mb-1">Nominal (Rp) *</label>
                      <input
                        required
                        min={10000}
                        step={5000}
                        type="number"
                        value={form.amount}
                        onChange={(e) => setForm({ ...form, amount: e.target.value })}
                        className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
                      />
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {[25000, 50000, 100000, 250000].map((nom) => (
                      <button
                        key={nom}
                        type="button"
                        onClick={() => setForm({ ...form, amount: String(nom) })}
                        className={`min-h-[36px] rounded-lg border px-2.5 py-1 text-xs font-bold ${
                          Number(form.amount) === nom
                            ? "border-[#FF6600] bg-[#FFE3C7] text-[#2B1D14]"
                            : "border-[#FFCC9F] text-[#7A5C45]"
                        }`}
                      >
                        {formatRp(nom)}
                      </button>
                    ))}
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <select
                      value={form.paymentMethod}
                      onChange={(e) => setForm({ ...form, paymentMethod: e.target.value })}
                      className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-xs md:text-sm"
                    >
                      <option>Transfer BSI</option>
                      <option>QRIS Elfosa</option>
                      <option>Bank Lain</option>
                    </select>
                    <input
                      type="tel"
                      value={form.whatsapp}
                      onChange={(e) => setForm({ ...form, whatsapp: e.target.value })}
                      placeholder="WhatsApp (opsional)"
                      className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-xs md:text-sm"
                    />
                  </div>

                  <label className="flex items-center gap-2 text-xs font-semibold text-slate-600">
                    <input
                      type="checkbox"
                      checked={form.isAnonymous}
                      onChange={(e) => setForm({ ...form, isAnonymous: e.target.checked })}
                      className="rounded border-slate-300 text-[#E75C16]"
                    />
                    Tampilkan sebagai Hamba Allah
                  </label>

                  {error && (
                    <div className="rounded-xl bg-red-50 px-3.5 py-2 text-xs font-semibold text-red-700">
                      {error}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={loading}
                    className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-[#FF6600] px-5 py-3 text-sm font-bold text-[#2B1D14] hover:bg-[#FF7C36] disabled:opacity-60"
                  >
                    {loading && <Loader2 className="h-4 w-4 animate-spin" />}
                    Kirim
                  </button>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
