import Link from "next/link";
import { getHomeOurPrograms } from "../../../../../lib/home/queries";
import HeaderFiltersForm from "./HeaderFiltersForm";
import ItemsTable from "./ItemsTable";

export default async function OurProgramsAdminPage() {
  const ourPrograms = await getHomeOurPrograms();

  return (
    <div>
      <h1 className="text-2xl font-extrabold text-slate-900 mb-1">Program Kami</h1>
      <p className="text-gray-500 text-sm mb-6">
        Kelola judul section, filter kategori, dan daftar program di halaman beranda.
      </p>

      <HeaderFiltersForm initial={ourPrograms} />

      <div className="max-w-4xl mt-2">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-bold text-slate-900">Daftar Program ({ourPrograms.items.length})</h2>
          <Link
            href="/admin/home/our-programs/items/new"
            className="text-sm font-semibold text-white bg-surau-blue hover:bg-blue-800 px-4 py-2 rounded-xl transition-colors"
          >
            + Tambah Program
          </Link>
        </div>
        <ItemsTable items={ourPrograms.items} filters={ourPrograms.filters} />
      </div>
    </div>
  );
}
