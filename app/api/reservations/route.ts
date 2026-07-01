import { NextRequest, NextResponse } from "next/server";
import {
  confirmPurchase,
  getReservationByCedula,
  reserveGift,
} from "@/lib/data-access";

export async function GET(request: NextRequest) {
  const cedula = request.nextUrl.searchParams.get("cedula")?.trim();
  if (!cedula) {
    return NextResponse.json({ error: "missing_cedula" }, { status: 400 });
  }
  const result = await getReservationByCedula(cedula);
  return NextResponse.json({ result });
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  const cedula = String(body.cedula ?? "").trim();
  const giftId = String(body.giftId ?? "").trim();

  if (!cedula || !giftId) {
    return NextResponse.json({ error: "missing_fields" }, { status: 400 });
  }

  const result = await reserveGift(cedula, giftId);
  if (!result.ok) {
    return NextResponse.json({ error: result.error }, { status: 409 });
  }
  return NextResponse.json(result);
}

export async function PATCH(request: NextRequest) {
  const body = await request.json();
  const cedula = String(body.cedula ?? "").trim();
  const purchased = Boolean(body.purchased);

  if (!cedula) {
    return NextResponse.json({ error: "missing_cedula" }, { status: 400 });
  }

  const reservation = await confirmPurchase(cedula, purchased);
  if (!reservation) {
    return NextResponse.json({ error: "not_found" }, { status: 404 });
  }
  return NextResponse.json({ reservation });
}
