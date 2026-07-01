"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, RefreshCcw } from "lucide-react";
import type { Gift } from "@/lib/data/gifts.seed";
import { readCedulaCookie, writeCedulaCookie } from "@/lib/cookies";
import GiftCard from "./GiftCard";
import FiltersBar from "./FiltersBar";
import CedulaGate from "./CedulaGate";
import PurchaseConfirmDialog from "./PurchaseConfirmDialog";

interface ReservationInfo {
  reservation: { cedula: string; giftId: string; changedOnce: boolean; status: "reserved" | "purchased" };
  gift: Gift | undefined;
}

const formatter = new Intl.NumberFormat("es-CO", {
  style: "currency",
  currency: "COP",
  maximumFractionDigits: 0,
});

export default function RegistryClient({
  initialGifts,
  categories,
}: {
  initialGifts: Gift[];
  categories: string[];
}) {
  const [gifts, setGifts] = useState<Gift[]>(initialGifts);
  const [search, setSearch] = useState("");
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const bounds: [number, number] = useMemo(() => {
    const prices = initialGifts.map((g) => g.price);
    return [Math.min(...prices), Math.max(...prices)];
  }, [initialGifts]);
  const [priceRange, setPriceRange] = useState<[number, number]>(bounds);

  const [myReservation, setMyReservation] = useState<ReservationInfo | null>(null);
  const [pendingGift, setPendingGift] = useState<Gift | null>(null);
  const [isChange, setIsChange] = useState(false);
  const [gateError, setGateError] = useState<string | null>(null);
  const [lockedNotice, setLockedNotice] = useState<string | null>(null);
  const [showPurchaseDialog, setShowPurchaseDialog] = useState(false);

  useEffect(() => {
    const cedula = readCedulaCookie();
    if (!cedula) return;
    fetch(`/api/reservations?cedula=${encodeURIComponent(cedula)}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.result) setMyReservation(data.result);
      })
      .catch(() => {});
  }, []);

  const FEATURED_CATEGORY = "Alimentación y Lactancia";

  const filtered = useMemo(() => {
    const base = gifts.filter((g) => {
      const matchesSearch = g.name.toLowerCase().includes(search.toLowerCase());
      const matchesCategory =
        selectedCategories.length === 0 || selectedCategories.includes(g.category);
      const matchesPrice = g.price >= priceRange[0] && g.price <= priceRange[1];
      return matchesSearch && matchesCategory && matchesPrice;
    });
    // Lactancia always first unless the user explicitly filtered to another category
    const lactanciaActive =
      selectedCategories.length === 0 || selectedCategories.includes(FEATURED_CATEGORY);
    if (!lactanciaActive) return base;
    return [
      ...base.filter((g) => g.category === FEATURED_CATEGORY),
      ...base.filter((g) => g.category !== FEATURED_CATEGORY),
    ];
  }, [gifts, search, selectedCategories, priceRange]);

  function toggleCategory(category: string) {
    setSelectedCategories((prev) =>
      prev.includes(category) ? prev.filter((c) => c !== category) : [...prev, category]
    );
  }

  function handleReserveClick(gift: Gift) {
    setGateError(null);
    setLockedNotice(null);

    if (myReservation) {
      if (myReservation.gift?.id === gift.id) return;
      if (myReservation.reservation.changedOnce) {
        setLockedNotice(
          "Ya usaste tu única oportunidad para cambiar de regalo. ¡Gracias por tu selección anterior!"
        );
        return;
      }
      setIsChange(true);
    } else {
      setIsChange(false);
    }
    setPendingGift(gift);
  }

  async function handleConfirmCedula(cedula: string) {
    if (!pendingGift) return;
    try {
      const res = await fetch("/api/reservations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ cedula, giftId: pendingGift.id }),
      });
      const data = await res.json();

      if (!res.ok) {
        if (data.error === "already_reserved_locked") {
          setGateError("Ya usaste tu única oportunidad para cambiar de regalo.");
        } else if (data.error === "gift_unavailable") {
          setGateError("Este regalo ya fue reservado por alguien más. Elige otro.");
        } else {
          setGateError("No pudimos procesar tu selección. Intenta de nuevo.");
        }
        return;
      }

      writeCedulaCookie(cedula);
      const previousGiftId = myReservation?.gift?.id;
      setMyReservation({ reservation: data.reservation, gift: data.gift });

      setGifts((prev) => {
        let next = prev.filter((g) => g.id !== data.gift.id);
        if (previousGiftId && previousGiftId !== data.gift.id) {
          const released = initialGifts.find((g) => g.id === previousGiftId);
          if (released && !next.some((g) => g.id === released.id)) {
            next = [...next, { ...released, status: "available" }];
          }
        }
        return next;
      });

      setPendingGift(null);
      window.open(data.gift.link, "_blank", "noopener,noreferrer");
    } catch {
      setGateError("Ocurrió un error de conexión. Intenta de nuevo.");
    }
  }

  async function handlePurchaseAnswer(purchased: boolean) {
    if (!myReservation) return;
    try {
      const res = await fetch("/api/reservations", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ cedula: myReservation.reservation.cedula, purchased }),
      });
      const data = await res.json();
      if (res.ok) {
        setMyReservation((prev) => (prev ? { ...prev, reservation: data.reservation } : prev));
      }
    } finally {
      setShowPurchaseDialog(false);
    }
  }

  return (
    <div className="grid lg:grid-cols-[280px_1fr] gap-8">
      <div className="space-y-5">
        <FiltersBar
          search={search}
          onSearchChange={setSearch}
          categories={categories}
          selectedCategories={selectedCategories}
          onToggleCategory={toggleCategory}
          priceBounds={bounds}
          priceRange={priceRange}
          onPriceRangeChange={setPriceRange}
        />

        {myReservation?.gift && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="torn-card bg-bs-navy text-bs-cream shadow-md p-5"
          >
            <p className="font-body text-xs uppercase tracking-wide text-bs-cream/70 mb-1">
              Tu selección
            </p>
            <h4 className="font-display font-semibold mb-1">{myReservation.gift.name}</h4>
            <p className="font-body text-sm text-bs-cream/80 mb-4">
              {formatter.format(myReservation.gift.price)}
            </p>

            {myReservation.reservation.status === "purchased" ? (
              <p className="flex items-center gap-2 font-body text-sm text-bs-gold">
                <CheckCircle2 size={16} /> ¡Ya marcado como comprado!
              </p>
            ) : (
              <button
                onClick={() => setShowPurchaseDialog(true)}
                className="w-full inline-flex items-center justify-center gap-2 bg-bs-gold text-bs-cream font-display font-semibold text-sm px-4 py-2.5 rounded-full hover:bg-bs-gold/90 transition-colors"
              >
                <CheckCircle2 size={15} />
                ¿Ya compraste?
              </button>
            )}

            {!myReservation.reservation.changedOnce && (
              <p className="font-body text-xs text-bs-cream/60 mt-3 flex items-center gap-1.5">
                <RefreshCcw size={12} /> Puedes cambiar tu selección una vez.
              </p>
            )}
          </motion.div>
        )}

        {lockedNotice && (
          <div className="font-body text-sm text-bs-navy/80 bg-bs-sky-light rounded-2xl p-4">
            {lockedNotice}
          </div>
        )}
      </div>

      <div>
        <p className="font-body text-sm text-bs-navy/60 mb-4">
          {filtered.length} regalo{filtered.length === 1 ? "" : "s"} disponible
          {filtered.length === 1 ? "" : "s"}
        </p>
        {(() => {
          const featured = filtered.filter((g) => g.category === FEATURED_CATEGORY);
          const rest = filtered.filter((g) => g.category !== FEATURED_CATEGORY);
          const showSection = featured.length > 0 && rest.length > 0;
          return (
            <>
              {showSection && (
                <p className="font-display font-semibold text-bs-gold text-sm uppercase tracking-widest mb-3 flex items-center gap-2">
                  <span>✦</span> Apoyo a la lactancia
                </p>
              )}
              <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-5">
                <AnimatePresence>
                  {featured.map((gift) => (
                    <GiftCard key={gift.id} gift={gift} featured onReserve={handleReserveClick} />
                  ))}
                </AnimatePresence>
              </div>

              {showSection && rest.length > 0 && (
                <p className="font-display font-semibold text-bs-navy/50 text-sm uppercase tracking-widest mt-8 mb-3 flex items-center gap-2">
                  <span>✦</span> Más regalos
                </p>
              )}
              {rest.length > 0 && (
                <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-5">
                  <AnimatePresence>
                    {rest.map((gift) => (
                      <GiftCard key={gift.id} gift={gift} onReserve={handleReserveClick} />
                    ))}
                  </AnimatePresence>
                </div>
              )}

              {!showSection && (
                <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-5">
                  <AnimatePresence>
                    {filtered.map((gift) => (
                      <GiftCard
                        key={gift.id}
                        gift={gift}
                        featured={gift.category === FEATURED_CATEGORY}
                        onReserve={handleReserveClick}
                      />
                    ))}
                  </AnimatePresence>
                </div>
              )}
            </>
          );
        })()}
      </div>

      {pendingGift && (
        <CedulaGate
          gift={pendingGift}
          knownCedula={myReservation?.reservation.cedula ?? readCedulaCookie()}
          isChange={isChange}
          errorMessage={gateError}
          onConfirm={handleConfirmCedula}
          onClose={() => {
            setPendingGift(null);
            setGateError(null);
          }}
        />
      )}

      {showPurchaseDialog && myReservation?.gift && (
        <PurchaseConfirmDialog
          gift={myReservation.gift}
          onAnswer={handlePurchaseAnswer}
          onClose={() => setShowPurchaseDialog(false)}
        />
      )}
    </div>
  );
}
