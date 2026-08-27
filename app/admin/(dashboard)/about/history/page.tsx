import { getHistory } from "../../../../../lib/about/queries";
import HistoryForm from "./HistoryForm";

export default async function HistoryAdminPage() {
  const history = await getHistory();

  return (
    <div>
      <h1 className="text-2xl font-extrabold text-slate-900 mb-1">Sejarah</h1>
      <p className="text-gray-500 text-sm mb-6">
        Kelola konten section Sejarah di halaman About.
      </p>
      <HistoryForm initial={history} />
    </div>
  );
}
