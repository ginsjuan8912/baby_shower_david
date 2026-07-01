export const dynamic = "force-dynamic";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { getCategories, getGifts } from "@/lib/data-access";
import RegistryClient from "@/components/registry/RegistryClient";

export default async function RegalosPage() {
  const gifts = await getGifts();
  const categories = await getCategories();

  return (
    <main className="flex-1 px-6 sm:px-10 py-16 max-w-6xl mx-auto w-full">
      <Link
        href="/"
        className="inline-flex items-center gap-2 font-body text-sm text-bs-navy/70 hover:text-bs-navy mb-8"
      >
        <ArrowLeft size={16} />
        Volver al inicio
      </Link>

      <h1 className="font-script text-5xl text-bs-gold mb-2">Lista de regalos</h1>
      <p className="font-body text-bs-navy/75 max-w-xl mb-10">
        Busca, filtra por categoría o por precio, y elige el detalle que quieras
        regalarle a David Josué. Al reservarlo te pediremos tu cédula para que
        quede solo para ti.
      </p>

      <RegistryClient initialGifts={gifts} categories={categories} />
    </main>
  );
}
