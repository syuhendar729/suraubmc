import Link from "next/link";
import { getBmcClasses } from "../../../../../lib/bmc/queries";
import ClassesTable from "./ClassesTable";

export default async function BmcClassesAdminPage() {
  const classes = await getBmcClasses();

  return (
    <div>
      <div className="flex items-center justify-between mb-1">
        <h1 className="text-2xl font-extrabold text-slate-900">Kelas BMC University</h1>
        <Link
          href="/admin/bmc-university/classes/new"
          className="text-sm font-semibold text-white bg-surau-blue hover:bg-blue-800 px-4 py-2 rounded-xl transition-colors"
        >
          + Tambah Kelas
        </Link>
      </div>
      <p className="text-gray-500 text-sm mb-6">
        Kelola kelas-kelas Intrapreneur & Entrepreneur di BMC University ({classes.length} kelas).
      </p>
      <div className="max-w-3xl">
        <ClassesTable classes={classes} />
      </div>
    </div>
  );
}
