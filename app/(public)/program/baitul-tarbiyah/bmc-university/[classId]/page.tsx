// File: src/app/program/baitul-tarbiyah/bmc-university/[classId]/page.tsx
// Halaman detail untuk 1 kelas di BMC University — gaya "halaman beli tiket":
// galeri gambar di kiri, info + tombol daftar di kanan, deskripsi lengkap di bawah.

import Link from "next/link";
import { notFound } from "next/navigation";
import ProgramIcon from "../../../ProgramIcon";
import ImageGallery from "../ImageGallery";
import ShareButton from "../ShareButton";
import RegisterButton from "./RegisterButton";
import { bmcCategories } from "../categories";
import { getBmcClass, getBmcPaymentInfo } from "../../../../../../lib/bmc/queries";

export default async function BMCClassDetailPage({
  params,
}: {
  params: Promise<{ classId: string }>;
}) {
  const { classId } = await params;
  const kelas = await getBmcClass(classId);

  if (!kelas) {
    notFound();
  }

  const paymentInfo = await getBmcPaymentInfo();
  const category = bmcCategories.find((c) => c.id === kelas.category);
  const MIN_INFAQ = `Rp ${kelas.min_infaq.toLocaleString("id-ID")}`;

  return (
    <div className="bg-surau-cream text-slate-900 min-h-screen py-16 px-4 md:px-12 lg:px-20">
      <div className="max-w-6xl mx-auto">
        <Link
          href="/program/baitul-tarbiyah/bmc-university"
          className="text-surau-blue font-semibold text-sm inline-flex items-center gap-1 mb-8 hover:underline"
        >
          ← Kembali ke BMC University
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
          {/* Kiri: Galeri gambar */}
          <div>
            <ImageGallery images={kelas.images} alt={kelas.title} />
          </div>

          {/* Kanan: Info & tombol daftar */}
          <div>
            <div className="flex items-start justify-between gap-4 mb-5">
              <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 leading-tight">
                {kelas.title}
              </h1>
              <ShareButton title={kelas.title} />
            </div>

            <div className="flex flex-col gap-3 mb-6">
              <div className="flex items-center gap-2.5 text-gray-600 text-sm">
                <ProgramIcon name="calendar" className="w-5 h-5 text-surau-blue shrink-0" />
                {kelas.schedule}
              </div>
              <div className="flex items-center gap-2.5 text-gray-600 text-sm">
                <ProgramIcon name="pin" className="w-5 h-5 text-surau-blue shrink-0" />
                {kelas.location}
              </div>
              <div className="flex items-center gap-2.5 text-gray-600 text-sm">
                <ProgramIcon name={category?.iconName || "briefcase"} className="w-5 h-5 text-surau-blue shrink-0" />
                Kategori {category?.title} — BMC University
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 mb-6">
              <span className="inline-block bg-surau-blue/10 text-surau-blue font-bold text-xs px-4 py-1.5 rounded-full">
                {category?.title || "BMC University"}
              </span>
              {kelas.allow_free ? (
                <span className="inline-block bg-green-100 text-green-700 font-bold text-xs px-4 py-1.5 rounded-full">
                  Gratis · Infaq sukarela
                </span>
              ) : (
                <span className="inline-block bg-surau-new-yellow/20 text-yellow-700 font-bold text-xs px-4 py-1.5 rounded-full">
                  Infaq mulai {MIN_INFAQ}
                </span>
              )}
            </div>

            <RegisterButton
              classId={kelas.id}
              className={kelas.title}
              paymentInfo={paymentInfo}
              minInfaq={kelas.min_infaq}
              infaqOptions={kelas.infaq_options}
              allowFree={!!kelas.allow_free}
            />

            <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm text-sm text-gray-500 leading-relaxed">
              {kelas.allow_free ? (
                <>
                  Kelas ini bisa diikuti <strong className="text-slate-900 font-semibold">gratis</strong>. Jika ingin
                  berinfaq, nominal minimal{" "}
                  <strong className="text-slate-900 font-semibold">{MIN_INFAQ}</strong> dengan melampirkan bukti infaq,
                  sebagai bentuk kemandirian dan keberkahan bersama dalam program pelatihan BMC University.
                </>
              ) : (
                <>
                  Isi form pendaftaran dan lampirkan bukti infaq. Infaq minimal{" "}
                  <strong className="text-slate-900 font-semibold">{MIN_INFAQ}</strong> per kelas yang diikuti, sebagai
                  bentuk kemandirian dan keberkahan bersama dalam program pelatihan BMC University.
                </>
              )}
            </div>
          </div>
        </div>

        {/* Bawah: Tentang Kelas (full width) */}
        <div className="max-w-3xl mt-16">
          <h2 className="text-xl md:text-2xl font-bold text-slate-900 mb-4 pb-4 border-b border-gray-200">
            Tentang Kelas
          </h2>
          <div className="flex flex-col gap-4 mb-8">
            {kelas.description.map((paragraph, i) => (
              <p key={i} className="text-gray-700 leading-relaxed">
                {paragraph}
              </p>
            ))}
          </div>

          <div className="flex flex-col gap-3">
            {kelas.highlights.map((item, i) => (
              <div key={i} className="flex items-center gap-3">
                <ProgramIcon name={item.iconName} className="w-5 h-5 text-surau-blue shrink-0" />
                <span className="text-sm text-gray-600">{item.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
