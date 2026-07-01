import { FieldValue } from "firebase-admin/firestore";
import { db } from "./firebase/admin";
import { Gift, GiftStatus } from "./data/gifts.seed";

export interface Reservation {
  cedula: string;
  giftId: string;
  changedOnce: boolean;
  status: "reserved" | "purchased";
  createdAt: string;
  updatedAt: string;
}

export async function getGifts(): Promise<Gift[]> {
  const snap = await db.collection("gifts").where("status", "==", "available").get();
  return snap.docs.map((d) => ({ id: d.id, ...d.data() } as Gift));
}

export async function getCategories(): Promise<string[]> {
  const snap = await db.collection("gifts").get();
  const cats = new Set(snap.docs.map((d) => (d.data() as Gift).category));
  return Array.from(cats);
}

export async function getGiftById(giftId: string): Promise<Gift | undefined> {
  const doc = await db.collection("gifts").doc(giftId).get();
  return doc.exists ? ({ id: doc.id, ...doc.data() } as Gift) : undefined;
}

export async function getReservationByCedula(cedula: string): Promise<{
  reservation: Reservation;
  gift: Gift | undefined;
} | null> {
  const doc = await db.collection("reservations").doc(cedula).get();
  if (!doc.exists) return null;
  const reservation = doc.data() as Reservation;
  const gift = await getGiftById(reservation.giftId);
  return { reservation, gift };
}

export type ReserveResult =
  | { ok: true; reservation: Reservation; gift: Gift }
  | { ok: false; error: "gift_unavailable" | "already_reserved_locked" };

export async function reserveGift(cedula: string, giftId: string): Promise<ReserveResult> {
  const giftRef = db.collection("gifts").doc(giftId);
  const reservationRef = db.collection("reservations").doc(cedula);

  return db.runTransaction(async (tx) => {
    const [giftSnap, reservationSnap] = await Promise.all([
      tx.get(giftRef),
      tx.get(reservationRef),
    ]);

    const gift = giftSnap.data() as Gift | undefined;
    if (!gift || gift.status !== "available") {
      return { ok: false, error: "gift_unavailable" as const };
    }

    const now = new Date().toISOString();
    const existing = reservationSnap.exists ? (reservationSnap.data() as Reservation) : null;

    if (existing?.changedOnce) {
      return { ok: false, error: "already_reserved_locked" as const };
    }

    if (existing) {
      tx.update(db.collection("gifts").doc(existing.giftId), {
        status: "available" as GiftStatus,
        reservedBy: FieldValue.delete(),
      });
    }

    tx.update(giftRef, { status: "reserved" as GiftStatus, reservedBy: cedula });

    const reservation: Reservation = {
      cedula,
      giftId,
      changedOnce: existing ? true : false,
      status: "reserved",
      createdAt: existing?.createdAt ?? now,
      updatedAt: now,
    };
    tx.set(reservationRef, reservation);

    return {
      ok: true,
      reservation,
      gift: { ...gift, status: "reserved" as GiftStatus, reservedBy: cedula },
    };
  });
}

export async function getEventConfig(): Promise<{ address: string | null }> {
  const doc = await db.collection("config").doc("event").get();
  if (!doc.exists) return { address: null };
  const data = doc.data() as { address?: string };
  return { address: data.address ?? null };
}

export async function confirmPurchase(cedula: string, purchased: boolean): Promise<Reservation | null> {
  const reservationRef = db.collection("reservations").doc(cedula);
  const snap = await reservationRef.get();
  if (!snap.exists) return null;

  const existing = snap.data() as Reservation;
  const now = new Date().toISOString();
  const updates: Partial<Reservation> = { updatedAt: now };

  if (purchased) {
    updates.status = "purchased";
    await db.collection("gifts").doc(existing.giftId).update({ status: "purchased" as GiftStatus });
  }

  await reservationRef.update(updates);
  return { ...existing, ...updates };
}
