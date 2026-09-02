import { getBmcClasses, getBmcRegistrations } from "../../../../../lib/bmc/queries";
import ClassPicker from "./ClassPicker";
import RegistrationsTable from "./RegistrationsTable";

export default async function BmcRegistrationsAdminPage({
  searchParams,
}: {
  searchParams: Promise<{ classId?: string }>;
}) {
  const { classId } = await searchParams;
  const classes = await getBmcClasses();

  if (classes.length === 0) {
    return (
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 mb-1">Peserta Kelas</h1>
        <p className="text-gray-500 text-sm">Belum ada kelas BMC University. Tambahkan kelas terlebih dahulu.</p>
      </div>
    );
  }

  const selectedId = classId && classes.some((c) => c.id === classId) ? classId : classes[0].id;
  const registrations = await getBmcRegistrations(selectedId);

  return (
    <div>
      <h1 className="text-2xl font-extrabold text-slate-900 mb-1">Peserta Kelas</h1>
      <p className="text-gray-500 text-sm mb-6">
        Lihat pendaftar dan bukti transfer infaq per kelas BMC University.
      </p>

      <div className="mb-6">
        <ClassPicker classes={classes} selectedId={selectedId} />
      </div>

      <div className="max-w-6xl">
        <p className="text-sm font-semibold text-slate-700 mb-3">
          {registrations.length} peserta terdaftar
        </p>
        <RegistrationsTable registrations={registrations} />
      </div>
    </div>
  );
}
