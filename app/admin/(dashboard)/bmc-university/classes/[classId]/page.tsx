import Link from "next/link";
import { notFound } from "next/navigation";
import { getBmcClass } from "../../../../../../lib/bmc/queries";
import ClassForm from "./ClassForm";

export default async function BmcClassDetailAdminPage({
  params,
}: {
  params: Promise<{ classId: string }>;
}) {
  const { classId } = await params;
  const isNew = classId === "new";

  const kelas = isNew
    ? {
        id: "",
        category: "intrapreneur" as const,
        title: "",
        icon_name: "sparkles",
        images: [] as string[],
        schedule: "Kelas reguler, jadwal gelombang berikutnya info lewat WhatsApp",
        location: "Surau BMC, Bandar Lampung",
        short_description: "",
        description: [] as string[],
        highlights: [] as { iconName: string; text: string }[],
        min_infaq: 10000,
        infaq_options: [10000, 25000, 50000, 100000, 200000],
        allow_free: false,
      }
    : await getBmcClass(classId);

  if (!kelas) {
    notFound();
  }

  return (
    <div>
      <Link
        href="/admin/bmc-university/classes"
        className="text-surau-blue font-semibold text-sm inline-flex items-center gap-1 mb-6 hover:underline"
      >
        ← Kembali ke Kelas BMC University
      </Link>
      <h1 className="text-2xl font-extrabold text-slate-900 mb-1">
        {isNew ? "Tambah Kelas" : "Edit Kelas"}
      </h1>
      <p className="text-gray-500 text-sm mb-6">
        {isNew ? "Buat kelas baru untuk BMC University." : "Ubah detail kelas ini."}
      </p>
      <ClassForm initial={kelas} isNew={isNew} />
    </div>
  );
}
