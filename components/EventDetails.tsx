"use client";

import { motion } from "framer-motion";
import { CalendarHeart, Clock, MapPin, Gift } from "lucide-react";
import CountdownTimer from "./CountdownTimer";

export default function EventDetails({ address }: { address: string | null }) {
  const DETAILS = [
    { icon: CalendarHeart, title: "Fecha", text: "Domingo 19 de julio" },
    { icon: Clock, title: "Hora", text: "3:00 PM" },
    { icon: MapPin, title: "Lugar", text: address ?? "Por confirmar" },
    { icon: Gift, title: "Obsequio", text: "Pañales etapa 2 + regalo de la lista" },
  ];

  return (
    <section className="relative px-6 sm:px-10 py-20">
      <div className="mx-auto max-w-5xl text-center">
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="font-script text-5xl text-bs-gold mb-2"
        >
          Falta muy poco
        </motion.h2>
        <p className="font-body text-bs-navy/70 mb-8">
          La cuenta regresiva para conocer a David Josué ya empezó
        </p>

        <CountdownTimer />

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {DETAILS.map((d, i) => (
            <motion.div
              key={d.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              whileHover={{ rotate: i % 2 === 0 ? 1.5 : -1.5 }}
              className="torn-card bg-bs-cream/90 paper-grain shadow-md border border-white/70 px-5 py-6 text-left"
            >
              <d.icon className="text-bs-gold mb-3" size={28} strokeWidth={1.8} />
              <h3 className="font-display font-semibold text-bs-navy">{d.title}</h3>
              <p className={[
                "font-body text-sm mt-1",
                !address && d.title === "Lugar" ? "text-bs-navy/40 italic" : "text-bs-navy/75",
              ].join(" ")}>
                {d.text}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
