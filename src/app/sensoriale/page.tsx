import { fetchCondizioniCampoTaviano } from "@/lib/meteo";
import { SensorialeClient } from "@/components/sensoriale/SensorialeClient";

export const dynamic = "force-dynamic";

export default async function SensorialePage() {
  const meteo = await fetchCondizioniCampoTaviano();
  return <SensorialeClient initialMeteo={meteo} />;
}
