"use client";

import { motion } from "framer-motion";
import { MapPin } from "lucide-react";

export default function MapSection({ address }: { address: string | null }) {
  if (!address) {
    return (
      <section className="relative px-6 sm:px-10 py-16 pb-28">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="font-script text-4xl text-bs-navy mb-3">¿Cómo llegamos?</h2>
          <p className="font-body text-bs-navy/45 italic">
            El lugar está por confirmarse — pronto tendrás la dirección aquí.
          </p>
        </div>
      </section>
    );
  }

  const embedSrc = `https://www.google.com/maps?q=${encodeURIComponent(address)}&output=embed`;
  const directionsUrl = `https://www.google.com/maps/search/?api=query&query=${encodeURIComponent(address)}`;

  return (
    <section className="relative px-6 sm:px-10 py-16 pb-28">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mx-auto max-w-4xl"
      >
        <h2 className="font-script text-4xl text-bs-navy text-center mb-2">
          ¿Cómo llegamos?
        </h2>
        <p className="font-body text-bs-navy/70 text-center mb-8">{address}</p>

        <div className="torn-card overflow-hidden shadow-xl border-4 border-bs-cream">
          <iframe
            title="Ubicación del Baby Shower"
            src={embedSrc}
            width="100%"
            height="360"
            style={{ border: 0 }}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>

        <div className="flex justify-center mt-6">
          <a
            href={directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-bs-navy text-bs-cream font-display font-semibold px-7 py-3.5 rounded-full shadow-md hover:bg-bs-navy/90 transition-colors"
          >
            <MapPin size={18} />
            Abrir en Google Maps
          </a>
        </div>
      </motion.div>
    </section>
  );
}
