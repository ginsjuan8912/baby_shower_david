"use client";

import { motion } from "framer-motion";

interface Balloon {
  left: string;
  top: string;
  size: number;
  color: string;
  duration: number;
  delay: number;
}

interface Cloud {
  left: string;
  top: string;
  scale: number;
  duration: number;
  delay: number;
  opacity: number;
}

const BALLOONS: Balloon[] = [
  { left: "6%", top: "8%", size: 64, color: "#AFD9E8", duration: 7, delay: 0 },
  { left: "88%", top: "14%", size: 48, color: "#F3D9A4", duration: 8.5, delay: 0.6 },
  { left: "14%", top: "62%", size: 40, color: "#D9A949", duration: 6.5, delay: 1.1 },
  { left: "92%", top: "70%", size: 56, color: "#CDE8F0", duration: 9, delay: 0.3 },
  { left: "48%", top: "4%", size: 36, color: "#F3D9A4", duration: 7.5, delay: 1.4 },
];

const CLOUDS: Cloud[] = [
  { left: "0%", top: "20%", scale: 1.4, duration: 38, delay: 0, opacity: 0.9 },
  { left: "55%", top: "5%", scale: 1, duration: 46, delay: 4, opacity: 0.8 },
  { left: "20%", top: "80%", scale: 1.2, duration: 52, delay: 8, opacity: 0.7 },
  { left: "75%", top: "55%", scale: 0.9, duration: 40, delay: 2, opacity: 0.65 },
];

function CloudShape({ opacity }: { opacity: number }) {
  return (
    <svg width="160" height="90" viewBox="0 0 160 90" fill="none" style={{ opacity }}>
      <ellipse cx="50" cy="55" rx="50" ry="28" fill="white" />
      <ellipse cx="95" cy="42" rx="40" ry="32" fill="white" />
      <ellipse cx="125" cy="58" rx="35" ry="22" fill="white" />
    </svg>
  );
}

function BalloonShape({ color, size }: { color: string; size: number }) {
  return (
    <svg width={size} height={size * 1.4} viewBox="0 0 100 140" fill="none">
      <ellipse cx="50" cy="50" rx="42" ry="50" fill={color} />
      <ellipse cx="35" cy="32" rx="12" ry="16" fill="white" opacity="0.35" />
      <path d="M50 100 L44 110 L56 110 Z" fill={color} />
      <line x1="50" y1="112" x2="50" y2="138" stroke="#caa" strokeWidth="1.5" opacity="0.5" />
    </svg>
  );
}

export default function FloatingDecor({ className = "" }: { className?: string }) {
  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden="true">
      {CLOUDS.map((c, i) => (
        <motion.div
          key={`cloud-${i}`}
          className="absolute"
          style={{ left: c.left, top: c.top, scale: c.scale }}
          animate={{ x: ["-10%", "110%"] }}
          transition={{ duration: c.duration, delay: c.delay, repeat: Infinity, ease: "linear" }}
        >
          <CloudShape opacity={c.opacity} />
        </motion.div>
      ))}
      {BALLOONS.map((b, i) => (
        <motion.div
          key={`balloon-${i}`}
          className="absolute"
          style={{ left: b.left, top: b.top }}
          animate={{ y: [0, -22, 0], rotate: [-3, 3, -3] }}
          transition={{ duration: b.duration, delay: b.delay, repeat: Infinity, ease: "easeInOut" }}
        >
          <BalloonShape color={b.color} size={b.size} />
        </motion.div>
      ))}
    </div>
  );
}
