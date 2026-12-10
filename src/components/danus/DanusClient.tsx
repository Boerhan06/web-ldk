"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingBag, MessageCircle } from "lucide-react";
import { ORG_INFO } from "@/data/elfosa";
import { HoverCard, SlidingTabs, snappySpring, smoothEase } from "@/components/motion/MotionPrimitives";

interface Product {
  id: string;
  name: string;
  slug: string;
  category: string;
  price: number;
  description: string;
  badge: string | null;
  inStock: boolean;
  whatsappText: string;
}

function formatRp(n: number) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(n);
}

export function DanusClient({ products }: { products: Product[] }) {
  const [cat, setCat] = useState("ALL");
  const filtered = cat === "ALL" ? products : products.filter((p) => p.category === cat);

  return (
    <div>
      <div className="overflow-x-auto no-scrollbar -mx-4 px-4 md:mx-0 md:px-0 mb-5 md:mb-8">
        <SlidingTabs
          layoutId="danus-category-tabs"
          active={cat}
          onChange={setCat}
          className="flex-nowrap md:flex-wrap"
          tabs={[
            { key: "ALL", label: "Semua" },
            { key: "MERCHANDISE", label: "Merchandise" },
            { key: "KULINER", label: "Kuliner" },
            { key: "BUKU", label: "Buku" },
            { key: "JASA", label: "Jasa" },
          ]}
        />
      </div>

      {/* 2-col compact grid on mobile, 3-col on lg with popLayout */}
      <motion.div layout className="grid grid-cols-2 gap-2.5 md:gap-5 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {filtered.map((p) => {
            const waUrl = `https://wa.me/${ORG_INFO.whatsappNumber}?text=${encodeURIComponent(
              p.whatsappText
            )}`;
            return (
              <motion.div
                layout
                key={p.id}
                initial={{ opacity: 0, scale: 0.95, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.24, ease: smoothEase }}
              >
                <HoverCard className="flex h-full flex-col justify-between overflow-hidden rounded-xl md:rounded-3xl border border-[#FFCC9F] bg-white hover:border-[#FF7C36]">
                  <div>
                    <div className="bg-[#FFE3C7]/55 p-3 md:p-5">
                      <div className="flex items-center justify-between gap-1">
                        <span className="rounded-full bg-white border border-[#FFCC9F] px-2 py-0.5 text-[9px] md:text-[11px] font-bold text-[#2B1D14]">
                          {p.category}
                        </span>
                        {p.badge && (
                          <span className="rounded-full bg-[#FFB669] px-2 py-0.5 text-[9px] md:text-[10px] font-bold text-[#2B1D14]">
                            {p.badge}
                          </span>
                        )}
                      </div>
                      <div className="mt-2.5 md:mt-4 flex items-center justify-between">
                        <span className="text-sm md:text-xl font-extrabold text-[#2B1D14]">
                          {formatRp(p.price)}
                        </span>
                        <ShoppingBag className="h-4 w-4 md:h-6 md:w-6 text-[#FF7C36]/60" />
                      </div>
                    </div>
                    <div className="p-3 md:p-5">
                      <h3 className="text-xs md:text-base font-semibold md:font-extrabold text-slate-900 leading-snug line-clamp-2">
                        {p.name}
                      </h3>
                      <p className="mt-1 md:mt-1.5 text-[11px] md:text-xs text-slate-600 line-clamp-2">
                        {p.description}
                      </p>
                    </div>
                  </div>
                  <div className="px-3 pb-3 md:px-5 md:pb-5">
                    <motion.a
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.96 }}
                      transition={snappySpring}
                      href={waUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex min-h-[40px] w-full items-center justify-center gap-1.5 rounded-xl bg-[#FF6600] px-3 py-2 text-[11px] md:text-xs font-bold text-[#2B1D14] hover:bg-[#FF7C36]"
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                      Pesan WA
                    </motion.a>
                  </div>
                </HoverCard>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
