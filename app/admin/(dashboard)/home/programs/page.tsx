import { getHomePrograms } from "../../../../../lib/home/queries";
import ProgramsForm from "./ProgramsForm";

export default async function ProgramsAdminPage() {
  const programs = await getHomePrograms();

  return (
    <div>
      <h1 className="text-2xl font-extrabold text-slate-900 mb-1">Visi Utama Kami</h1>
      <p className="text-gray-500 text-sm mb-6">
        Kelola section "3 Amal" di tengah halaman beranda.
      </p>
      <ProgramsForm initial={programs} />
    </div>
  );
}
