import { getVisionMission } from "../../../../../lib/about/queries";
import VisiMisiForm from "./VisiMisiForm";

export default async function VisiMisiAdminPage() {
  const visionMission = await getVisionMission();

  return (
    <div>
      <h1 className="text-2xl font-extrabold text-slate-900 mb-1">Visi & Misi</h1>
      <p className="text-gray-500 text-sm mb-6">
        Kelola kartu visi dan poin-poin misi di halaman About.
      </p>
      <VisiMisiForm initial={visionMission} />
    </div>
  );
}
