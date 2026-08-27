import { getFivePillars } from "../../../../../lib/about/queries";
import PilarForm from "./PilarForm";

export default async function PilarAdminPage() {
  const fivePillars = await getFivePillars();

  return (
    <div>
      <h1 className="text-2xl font-extrabold text-slate-900 mb-1">Lima Pilar</h1>
      <p className="text-gray-500 text-sm mb-6">
        Kelola lima Baitul beserta statistik dan checklist masing-masing.
      </p>
      <PilarForm initial={fivePillars} />
    </div>
  );
}
