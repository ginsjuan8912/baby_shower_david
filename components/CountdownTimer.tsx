"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const EVENT_DATE = new Date("2026-07-19T15:00:00-05:00");

function getRemaining() {
  const diff = Math.max(0, EVENT_DATE.getTime() - Date.now());
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

const UNITS: { key: keyof ReturnType<typeof getRemaining>; label: string }[] = [
  { key: "days", label: "días" },
  { key: "hours", label: "horas" },
  { key: "minutes", label: "min" },
  { key: "seconds", label: "seg" },
];

export default function CountdownTimer() {
  const [remaining, setRemaining] = useState<ReturnType<typeof getRemaining> | null>(null);

  useEffect(() => {
    setRemaining(getRemaining());
    const id = setInterval(() => setRemaining(getRemaining()), 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="flex gap-3 sm:gap-5 justify-center">
      {UNITS.map((u) => (
        <motion.div
          key={u.key}
          whileHover={{ rotate: 2, scale: 1.04 }}
          className="torn-card bg-bs-cream shadow-md border border-white/70 px-4 sm:px-6 py-4 min-w-[72px] sm:min-w-[88px] text-center"
        >
          <span className="font-display font-bold text-3xl sm:text-4xl text-bs-navy tabular-nums">
            {remaining ? String(remaining[u.key]).padStart(2, "0") : "--"}
          </span>
          <p className="font-body text-xs sm:text-sm text-bs-navy/70 mt-1">{u.label}</p>
        </motion.div>
      ))}
    </div>
  );
}
