import { fetchAziendeInclusive } from "@/lib/rete";
import { ReteClient } from "@/components/rete/ReteClient";

export const dynamic = "force-dynamic";

export default async function RetePage() {
  const { aziende, fonte } = await fetchAziendeInclusive();
  return <ReteClient aziende={aziende} fonte={fonte} />;
}
