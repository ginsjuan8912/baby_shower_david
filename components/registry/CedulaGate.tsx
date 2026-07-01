"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, IdCard } from "lucide-react";
import type { Gift } from "@/lib/data/gifts.seed";

export default function CedulaGate({
  gift,
  knownCedula,
  isChange,
  onConfirm,
  onClose,
  errorMessage,
}: {
  gift: Gift;
  knownCedula: string | null;
  isChange: boolean;
  onConfirm: (cedula: string) => void;
  onClose: () => void;
  errorMessage: string | null;
}) {
  const [cedula, setCedula] = useState(knownCedula ?? "");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!cedula.trim()) return;
    onConfirm(cedula.trim());
  }

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-50 flex items-center justify-center bg-bs-navy/40 backdrop-blur-sm px-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <motion.form
          onClick={(e) => e.stopPropagation()}
          onSubmit={handleSubmit}
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 10 }}
          className="relative torn-card bg-bs-cream paper-grain shadow-2xl w-full max-w-sm p-7"
        >
          <button
            type="button"
            onClick={onClose}
            className="absolute top-4 right-4 text-bs-navy/50 hover:text-bs-navy"
            aria-label="Cerrar"
          >
            <X size={20} />
          </button>

          <h3 className="font-script text-3xl text-bs-gold mb-1">
            {isChange ? "Cambiar tu regalo" : "Reservar regalo"}
          </h3>
          <p className="font-body text-sm text-bs-navy/70 mb-1">{gift.name}</p>
          <p className="font-body text-xs text-bs-navy/60 mb-5">
            {isChange
              ? "Esta es tu única oportunidad para cambiar de selección."
              : "Usamos tu cédula para que nadie más elija el mismo regalo."}
          </p>

          <label className="block font-body text-sm font-medium text-bs-navy mb-1">
            Número de cédula
          </label>
          <input
            required
            disabled={Boolean(knownCedula)}
            value={cedula}
            onChange={(e) => setCedula(e.target.value)}
            placeholder="Ej. 1023456789"
            className="w-full rounded-xl border border-bs-navy/20 bg-white px-4 py-2.5 font-body text-bs-navy outline-none focus:border-bs-gold disabled:bg-bs-sky-light/40 mb-2"
          />

          {errorMessage && (
            <p className="font-body text-sm text-red-600 mb-3">{errorMessage}</p>
          )}

          <button
            type="submit"
            className="w-full mt-3 inline-flex items-center justify-center gap-2 bg-bs-navy text-bs-cream font-display font-semibold py-3 rounded-full shadow-md hover:bg-bs-navy/90 transition-colors"
          >
            <IdCard size={18} />
            Confirmar y continuar
          </button>
        </motion.form>
      </motion.div>
    </AnimatePresence>
  );
}
