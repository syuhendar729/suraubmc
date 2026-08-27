import { getAllAboutData } from "../../../../lib/about/queries";

export default async function AdminDashboardPage() {
  const { visionMission, sixValues, fivePillars, locations } =
    await getAllAboutData();

  const stats = [
    { label: "Kartu Visi", value: visionMission.cards.length, color: "bg-surau-blue" },
    { label: "Poin Misi", value: visionMission.missions.length, color: "bg-surau-blue" },
    { label: "Nilai Inti", value: sixValues.values.length, color: "bg-surau-new-yellow" },
    { label: "Pilar", value: fivePillars.pillars.length, color: "bg-surau-new-yellow" },
    { label: "Lokasi", value: locations.locations.length, color: "bg-surau-blue" },
  ];

  return (
    <div>
      <h1 className="text-2xl font-extrabold text-slate-900 mb-1">Dashboard</h1>
      <p className="text-gray-500 text-sm mb-8">
        Ringkasan konten halaman About yang sedang tayang di website.
      </p>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100"
          >
            <div className={`w-10 h-10 rounded-lg ${stat.color} mb-4`} />
            <p className="text-3xl font-extrabold text-slate-900">{stat.value}</p>
            <p className="text-xs text-gray-500 font-semibold mt-1">{stat.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
