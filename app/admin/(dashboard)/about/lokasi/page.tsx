import { getLocations } from "../../../../../lib/about/queries";
import LokasiForm from "./LokasiForm";

export default async function LokasiAdminPage() {
  const locations = await getLocations();

  return (
    <div>
      <h1 className="text-2xl font-extrabold text-slate-900 mb-1">Lokasi</h1>
      <p className="text-gray-500 text-sm mb-6">
        Kelola titik-titik lokasi Surau BMC di halaman About.
      </p>
      <LokasiForm initial={locations} />
    </div>
  );
}
