import { getHomeHero } from "../../../../../lib/home/queries";
import HeroForm from "./HeroForm";

export default async function HeroAdminPage() {
  const hero = await getHomeHero();

  return (
    <div>
      <h1 className="text-2xl font-extrabold text-slate-900 mb-1">Hero Beranda</h1>
      <p className="text-gray-500 text-sm mb-6">
        Kelola dua kartu hero (kiri & kanan) di paling atas halaman beranda.
      </p>
      <HeroForm initial={hero} />
    </div>
  );
}
