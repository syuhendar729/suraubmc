"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import type { BmcRegistration } from "../../../../../lib/bmc/types";
import { getProofSignedUrl, setRegistrationStatus } from "./actions";

function formatRupiah(value: number) {
  return `Rp ${value.toLocaleString("id-ID")}`;
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleString("id-ID", { dateStyle: "medium", timeStyle: "short" });
}

export default function RegistrationsTable({ registrations }: { registrations: BmcRegistration[] }) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const handleViewProof = async (path: string) => {
    const result = await getProofSignedUrl(path);
    if (result.success) {
      window.open(result.url, "_blank", "noopener,noreferrer");
    } else {
      alert(result.message);
    }
  };

  const handleToggleStatus = (id: number, current: "pending" | "verified") => {
    const next = current === "pending" ? "verified" : "pending";
    startTransition(async () => {
      await setRegistrationStatus(id, next);
      router.refresh();
    });
  };

  if (registrations.length === 0) {
    return <p className="text-sm text-gray-400 text-center py-10">Belum ada peserta yang mendaftar di kelas ini.</p>;
  }

  return (
    <div className="bg-white border border-gray-100 rounded-2xl shadow-sm overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-100 text-left">
              <th className="px-4 py-3 font-semibold text-gray-500 whitespace-nowrap">Tanggal</th>
              <th className="px-4 py-3 font-semibold text-gray-500 whitespace-nowrap">Nama</th>
              <th className="px-4 py-3 font-semibold text-gray-500 whitespace-nowrap">No. WA</th>
              <th className="px-4 py-3 font-semibold text-gray-500 whitespace-nowrap">Infaq</th>
              <th className="px-4 py-3 font-semibold text-gray-500 whitespace-nowrap">Metode</th>
              <th className="px-4 py-3 font-semibold text-gray-500 whitespace-nowrap">Rek. Pengirim</th>
              <th className="px-4 py-3 font-semibold text-gray-500 min-w-[200px]">Alasan</th>
              <th className="px-4 py-3 font-semibold text-gray-500 whitespace-nowrap">Status</th>
              <th className="px-4 py-3 font-semibold text-gray-500 whitespace-nowrap">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {registrations.map((reg) => (
              <tr key={reg.id} className="border-b border-gray-50 last:border-0 hover:bg-gray-50/60 align-top">
                <td className="px-4 py-3 text-gray-500 whitespace-nowrap">{formatDate(reg.created_at)}</td>
                <td className="px-4 py-3 font-semibold text-slate-900 whitespace-nowrap">{reg.name}</td>
                <td className="px-4 py-3 text-gray-600 whitespace-nowrap">{reg.phone}</td>
                <td className="px-4 py-3 text-gray-600 whitespace-nowrap">{formatRupiah(reg.infaq_amount)}</td>
                <td className="px-4 py-3 text-gray-600 uppercase whitespace-nowrap">
                  {reg.payment_method === "free" ? (
                    <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-green-100 text-green-700">Gratis</span>
                  ) : (
                    reg.payment_method
                  )}
                </td>
                <td className="px-4 py-3 text-gray-600 whitespace-nowrap">{reg.sender_account_name || "-"}</td>
                <td className="px-4 py-3 text-gray-600 max-w-xs">{reg.reason}</td>
                <td className="px-4 py-3 whitespace-nowrap">
                  <span
                    className={`text-xs font-bold px-3 py-1 rounded-full ${
                      reg.status === "verified" ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"
                    }`}
                  >
                    {reg.status === "verified" ? "Terverifikasi" : "Belum"}
                  </span>
                </td>
                <td className="px-4 py-3 whitespace-nowrap">
                  <div className="flex items-center gap-3">
                    {reg.proof_image_path ? (
                      <button
                        type="button"
                        onClick={() => handleViewProof(reg.proof_image_path)}
                        className="text-xs font-semibold text-surau-blue hover:underline"
                      >
                        Lihat Bukti
                      </button>
                    ) : (
                      <span className="text-xs text-gray-400">Tanpa bukti</span>
                    )}
                    <button
                      type="button"
                      disabled={isPending}
                      onClick={() => handleToggleStatus(reg.id, reg.status)}
                      className="text-xs font-semibold text-white bg-surau-blue hover:bg-blue-800 disabled:opacity-50 px-3 py-1.5 rounded-full transition-colors"
                    >
                      {reg.status === "pending" ? "Verifikasi" : "Batalkan"}
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
