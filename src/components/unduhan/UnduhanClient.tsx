"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FileDown, FileText, BookOpenText, ShieldCheck, FolderArchive } from "lucide-react";
import { HoverCard, SlidingTabs, snappySpring, smoothEase } from "@/components/motion/MotionPrimitives";

interface ResourceItem {
  id: string;
  title: string;
  description: string;
  category: string;
  fileType: string;
  fileSize: string;
  fileUrl: string;
  downloads: number;
}

const CAT_LABELS: Record<string, string> = {
  KURIKULUM: "Kurikulum",
  TAJWID: "Tajwid",
  KAJIAN: "RILMI",
  ADMINISTRASI: "SOP",
};

export function UnduhanClient({ initialResources }: { initialResources: ResourceItem[] }) {
  const [items, setItems] = useState(initialResources);
  const [filter, setFilter] = useState("ALL");

  const filtered = filter === "ALL" ? items : items.filter((r) => r.category === filter);

  const handleDownload = async (res: ResourceItem) => {
    try {
      const r = await fetch(`/api/resources/${res.id}/download`, { method: "POST" });
      if (r.ok) {
        const data = await r.json();
        setItems((prev) =>
          prev.map((item) =>
            item.id === res.id ? { ...item, downloads: data.downloads } : item
          )
        );
      }
    } catch {
      // fallback download
    }
    const a = document.createElement("a");
    a.href = res.fileUrl;
    a.download = res.fileUrl.split("/").pop() || "dokumen-elfosa.txt";
    document.body.appendChild(a);
    a.click();
    a.remove();
  };

  return (
    <div>
      <div className="overflow-x-auto no-scrollbar -mx-4 px-4 md:mx-0 md:px-0 mb-5 md:mb-8">
        <SlidingTabs
          layoutId="unduhan-category-tabs"
          active={filter}
          onChange={setFilter}
          className="flex-nowrap md:flex-wrap"
          tabs={[
            { key: "ALL", label: "Semua" },
            { key: "KURIKULUM", label: "Kurikulum" },
            { key: "TAJWID", label: "Tajwid" },
            { key: "KAJIAN", label: "RILMI" },
            { key: "ADMINISTRASI", label: "SOP" },
          ]}
        />
      </div>

      <motion.div layout className="grid gap-3 md:gap-5 md:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {filtered.map((res) => (
            <motion.div
              layout
              key={res.id}
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92 }}
              transition={{ duration: 0.24, ease: smoothEase }}
            >
              <HoverCard className="flex h-full flex-col justify-between rounded-xl md:rounded-3xl border border-[#FFCC9F] bg-white p-3.5 md:p-6 hover:border-[#FF7C36]">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#FFB669]/45 px-2.5 py-0.5 text-[11px] md:text-xs font-bold text-[#2B1D14]">
                      {res.category === "KURIKULUM" && <BookOpenText className="h-3 w-3" />}
                      {res.category === "TAJWID" && <FileText className="h-3 w-3" />}
                      {res.category === "KAJIAN" && <FolderArchive className="h-3 w-3" />}
                      {res.category === "ADMINISTRASI" && <ShieldCheck className="h-3 w-3" />}
                      {CAT_LABELS[res.category] || res.category}
                    </span>
                    <span className="text-[11px] md:text-xs font-semibold text-slate-400">
                      {res.fileType} • {res.fileSize}
                    </span>
                  </div>
                  <h3 className="mt-2.5 md:mt-3 text-sm md:text-base font-semibold md:font-extrabold text-slate-900">
                    {res.title}
                  </h3>
                  <p className="mt-1 md:mt-1.5 text-xs text-slate-600 line-clamp-2">
                    {res.description}
                  </p>
                </div>

                <div className="mt-3.5 md:mt-5 flex items-center justify-between border-t border-slate-100 pt-3 md:pt-4">
                  <span className="text-[11px] md:text-xs font-semibold text-slate-500">
                    {res.downloads} unduhan
                  </span>
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.96 }}
                    transition={snappySpring}
                    onClick={() => handleDownload(res)}
                    className="group inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-[#FF6600] px-4 py-2 text-xs font-bold text-[#2B1D14] hover:bg-[#FF7C36]"
                  >
                    <FileDown className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-y-0.5" />
                    Unduh
                  </motion.button>
                </div>
              </HoverCard>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
