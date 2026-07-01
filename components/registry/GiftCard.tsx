"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ImageOff, ExternalLink } from "lucide-react";
import type { Gift } from "@/lib/data/gifts.seed";

const formatter = new Intl.NumberFormat("es-CO", {
  style: "currency",
  currency: "COP",
  maximumFractionDigits: 0,
});

export default function GiftCard({
  gift,
  featured = false,
  onReserve,
}: {
  gift: Gift;
  featured?: boolean;
  onReserve: (gift: Gift) => void;
}) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9 }}
      whileHover={{ rotate: -1.2, y: -4 }}
      transition={{ duration: 0.35 }}
      className={[
        "torn-card paper-grain shadow-md p-5 flex flex-col",
        featured
          ? "bg-bs-cream border-2 border-bs-gold/60 shadow-[0_4px_24px_-4px_rgba(217,169,73,0.25)]"
          : "bg-bs-cream border border-white/70",
      ].join(" ")}
    >
      <div className="relative mb-4 aspect-square w-full overflow-hidden rounded-2xl">
        {gift.imageUrl ? (
          <Image
            src={gift.imageUrl}
            alt={gift.name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-1.5 border-2 border-dashed border-bs-navy/20 bg-bs-sky-light/40">
            <ImageOff size={26} className="text-bs-navy/35" strokeWidth={1.6} />
            <span className="font-body text-[11px] text-bs-navy/45 text-center px-2">
              Foto próximamente
            </span>
          </div>
        )}
        <span className="absolute top-2 left-2 font-body text-[11px] uppercase tracking-wide text-bs-navy/60 bg-white/90 px-2.5 py-1 rounded-full shadow-sm">
          {gift.category}
        </span>
        {featured && (
          <span className="absolute top-2 right-2 font-body text-[11px] font-semibold text-bs-gold bg-white/95 px-2.5 py-1 rounded-full shadow-sm border border-bs-gold/30">
            ✦ Destacado
          </span>
        )}
      </div>

      <h3 className="font-display font-semibold text-bs-navy leading-snug mb-1 flex-1">
        {gift.name}
      </h3>

      <p className={["font-display font-bold text-lg mb-4", featured ? "text-bs-gold" : "text-bs-gold"].join(" ")}>
        {formatter.format(gift.price)}
      </p>

      <button
        onClick={() => onReserve(gift)}
        className={[
          "inline-flex items-center justify-center gap-2 font-display font-semibold text-sm px-4 py-2.5 rounded-full transition-colors",
          featured
            ? "bg-bs-gold text-white hover:bg-bs-gold/90"
            : "bg-bs-navy text-bs-cream hover:bg-bs-navy/90",
        ].join(" ")}
      >
        Reservar
        <ExternalLink size={15} />
      </button>
    </motion.div>
  );
}
