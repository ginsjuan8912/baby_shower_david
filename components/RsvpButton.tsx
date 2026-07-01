"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MessageCircle, X } from "lucide-react";
import { buildRsvpMessage, buildWhatsAppLink } from "@/lib/whatsapp";

export default function RsvpButton({
  glow = true,
  onCompleted,
}: {
  glow?: boolean;
  onCompleted?: () => void;
}) {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [companions, setCompanions] = useState(0);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim()) return;
    const message = buildRsvpMessage(name.trim(), companions);
    window.open(buildWhatsAppLink(message), "_blank", "noopener,noreferrer");
    setOpen(false);
    onCompleted?.();
  }

  return (
    <>
      <motion.button
        whileTap={{ scale: 0.95 }}
        whileHover={{ scale: 1.03 }}
        onClick={() => setOpen(true)}
        className={`inline-flex items-center gap-2 bg-bs-navy text-bs-cream font-display font-semibold px-7 py-3.5 rounded-full hover:bg-bs-navy/90 transition-colors ${
          glow ? "glow-pulse-navy" : ""
        }`}
      >
        <MessageCircle size={20} />
        Confirmar asistencia
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-bs-navy/40 backdrop-blur-sm px-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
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
                onClick={() => setOpen(false)}
                className="absolute top-4 right-4 text-bs-navy/50 hover:text-bs-navy"
                aria-label="Cerrar"
              >
                <X size={20} />
              </button>
              <h3 className="font-script text-3xl text-bs-gold mb-1">¡Cuéntanos!</h3>
              <p className="font-body text-sm text-bs-navy/70 mb-5">
                Te llevaremos a WhatsApp con tu mensaje listo para enviar.
              </p>

              <label className="block font-body text-sm font-medium text-bs-navy mb-1">
                Tu nombre
              </label>
              <input
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Ej. María Pérez"
                className="w-full rounded-xl border border-bs-navy/20 bg-white px-4 py-2.5 font-body text-bs-navy outline-none focus:border-bs-gold mb-4"
              />

              <label className="block font-body text-sm font-medium text-bs-navy mb-1">
                Número de acompañantes
              </label>
              <input
                type="number"
                min={0}
                max={10}
                value={companions}
                onChange={(e) => setCompanions(Number(e.target.value))}
                className="w-full rounded-xl border border-bs-navy/20 bg-white px-4 py-2.5 font-body text-bs-navy outline-none focus:border-bs-gold mb-6"
              />

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 bg-bs-gold text-bs-cream font-display font-semibold py-3 rounded-full shadow-md hover:bg-bs-gold/90 transition-colors"
              >
                <MessageCircle size={18} />
                Enviar por WhatsApp
              </button>
            </motion.form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
