import { getHomeCampaigns } from "../../../../../lib/home/queries";
import CampaignsForm from "./CampaignsForm";

export default async function CampaignsAdminPage() {
  const campaigns = await getHomeCampaigns();

  return (
    <div>
      <h1 className="text-2xl font-extrabold text-slate-900 mb-1">Program Donasi</h1>
      <p className="text-gray-500 text-sm mb-6">
        Kelola daftar campaign donasi di halaman beranda.
      </p>
      <CampaignsForm initial={campaigns} />
    </div>
  );
}
