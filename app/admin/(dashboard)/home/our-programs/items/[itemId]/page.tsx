import Link from "next/link";
import { notFound } from "next/navigation";
import { getHomeOurPrograms } from "../../../../../../../lib/home/queries";
import ItemForm from "./ItemForm";

export default async function OurProgramItemPage({
  params,
}: {
  params: Promise<{ itemId: string }>;
}) {
  const { itemId } = await params;
  const ourPrograms = await getHomeOurPrograms();
  const isNew = itemId === "new";

  const item = isNew
    ? {
        id: Date.now(),
        title: "",
        category: ourPrograms.filters.find((f) => f.id !== "semua")?.id ?? "",
        desc: "",
        image: "/history.jpg",
        link: "#",
      }
    : ourPrograms.items.find((it) => it.id === Number(itemId));

  if (!item) {
    notFound();
  }

  return (
    <div>
      <Link
        href="/admin/home/our-programs"
        className="text-surau-blue font-semibold text-sm inline-flex items-center gap-1 mb-6 hover:underline"
      >
        ← Kembali ke Program Kami
      </Link>
      <h1 className="text-2xl font-extrabold text-slate-900 mb-1">
        {isNew ? "Tambah Program" : "Edit Program"}
      </h1>
      <p className="text-gray-500 text-sm mb-6">
        {isNew ? "Buat program baru untuk ditampilkan di beranda." : "Ubah detail program ini."}
      </p>
      <ItemForm initial={item} filters={ourPrograms.filters} />
    </div>
  );
}
