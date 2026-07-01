export const dynamic = "force-dynamic";

import Hero from "@/components/Hero";
import EventDetails from "@/components/EventDetails";
import MapSection from "@/components/MapSection";
import { getEventConfig } from "@/lib/data-access";

export default async function Home() {
  const { address } = await getEventConfig();

  return (
    <main className="flex-1">
      <Hero />
      <EventDetails address={address} />
      <MapSection address={address} />
    </main>
  );
}
