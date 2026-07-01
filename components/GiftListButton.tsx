"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Gift } from "lucide-react";

export default function GiftListButton({ glow = true }: { glow?: boolean }) {
  return (
    <motion.div whileTap={{ scale: 0.95 }} whileHover={{ scale: 1.03 }} className="inline-block">
      <Link
        href="/regalos"
        className={`inline-flex items-center gap-2 bg-bs-gold text-bs-cream font-display font-semibold px-7 py-3.5 rounded-full ${
          glow ? "glow-pulse" : ""
        }`}
      >
        <Gift size={20} />
        Ver lista de regalos
      </Link>
    </motion.div>
  );
}
