"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import FloatingDecor from "./FloatingDecor";
import RsvpButton from "./RsvpButton";
import GiftListButton from "./GiftListButton";

const RSVP_DONE_KEY = "bs_rsvp_done";

export default function Hero() {
  const [rsvpDone, setRsvpDone] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined" && localStorage.getItem(RSVP_DONE_KEY) === "1") {
      setRsvpDone(true);
    }
  }, []);

  function handleRsvpCompleted() {
    setRsvpDone(true);
    localStorage.setItem(RSVP_DONE_KEY, "1");
  }

  return (
    <section className="relative isolate min-h-[100vh] flex items-center overflow-hidden px-6 sm:px-10 pt-28 pb-20">
      <FloatingDecor />

      <div className="relative z-10 mx-auto w-full max-w-6xl grid md:grid-cols-[1fr_1.15fr] gap-10 items-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-left md:pr-6 order-1"
        >
          <p className="font-display font-semibold text-bs-navy/70 tracking-[0.3em] uppercase text-xs sm:text-sm mb-3">
            Nos vamos a conocer pronto
          </p>
          <h1 className="font-script text-6xl sm:text-7xl lg:text-8xl text-bs-gold leading-[0.95] drop-shadow-sm">
            Baby Shower
          </h1>
          <h2 className="font-script text-5xl sm:text-6xl lg:text-7xl text-bs-navy leading-[0.95] -mt-2">
            David Josué
          </h2>
          <p className="mt-6 font-body text-lg text-bs-navy/80 max-w-md">
            Una tarde de cielo, globos y mucho cariño para darle la bienvenida al
            nuevo integrante de la familia. ¡Nos encantaría contar contigo!
          </p>
        </motion.div>

        <div className="order-2 flex flex-col items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.92, rotate: -4 }}
            animate={{ opacity: 1, scale: 1, rotate: -2 }}
            transition={{ duration: 0.9, ease: "easeOut", delay: 0.2 }}
            className="relative mx-auto w-full max-w-sm md:max-w-md lg:max-w-xl"
          >
            <Image
              src="/images/bear.png"
              alt="Osito volando en su avión, ilustración del Baby Shower de David Josué"
              width={480}
              height={600}
              className="w-full h-auto drop-shadow-2xl"
              priority
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.5 }}
            className="mt-8 flex flex-col items-center gap-4"
          >
            <RsvpButton glow={!rsvpDone} onCompleted={handleRsvpCompleted} />
            <GiftListButton glow={rsvpDone} />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
