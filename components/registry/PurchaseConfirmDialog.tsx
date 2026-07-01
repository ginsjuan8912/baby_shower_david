"use client";

import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, X } from "lucide-react";
import type { Gift } from "@/lib/data/gifts.seed";

export default function PurchaseConfirmDialog({
  gift,
  onAnswer,
  onClose,
}: {
  gift: Gift;
  onAnswer: (purchased: boolean) => void;
  onClose: () => void;
}) {
  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-50 flex items-center justify-center bg-bs-navy/40 backdrop-blur-sm px-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <motion.div
          onClick={(e) => e.stopPropagation()}
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 10 }}
          className="relative torn-card bg-bs-cream paper-grain shadow-2xl w-full max-w-sm p-7 text-center"
        >
          <button
            type="button"
            onClick={onClose}
            className="absolute top-4 right-4 text-bs-navy/50 hover:text-bs-navy"
            aria-label="Cerrar"
          >
            <X size={20} />
          </button>

          <CheckCircle2 size={36} className="mx-auto text-bs-gold mb-3" />
          <h3 className="font-script text-3xl text-bs-navy mb-1">¿Ya compraste?</h3>
          <p className="font-body text-sm text-bs-navy/70 mb-6">{gift.name}</p>

          <div className="flex gap-3 justify-center">
            <button
              onClick={() => onAnswer(false)}
              className="flex-1 font-display font-semibold text-sm px-4 py-3 rounded-full border border-bs-navy/20 text-bs-navy/80 hover:bg-white transition-colors"
            >
              Todavía no
            </button>
            <button
              onClick={() => onAnswer(true)}
              className="flex-1 font-display font-semibold text-sm px-4 py-3 rounded-full bg-bs-navy text-bs-cream hover:bg-bs-navy/90 transition-colors"
            >
              Sí, ya compré
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
