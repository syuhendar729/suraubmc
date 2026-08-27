import { getSixValues } from "../../../../../lib/about/queries";
import NilaiForm from "./NilaiForm";

export default async function NilaiAdminPage() {
  const sixValues = await getSixValues();

  return (
    <div>
      <h1 className="text-2xl font-extrabold text-slate-900 mb-1">Nilai Inti</h1>
      <p className="text-gray-500 text-sm mb-6">
        Kelola enam nilai "Shaleh Bermanfaat" di halaman About.
      </p>
      <NilaiForm initial={sixValues} />
    </div>
  );
}
