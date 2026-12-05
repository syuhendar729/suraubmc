"use client";

import { useActionState, useState } from "react";
import Image from "next/image";
import type { BmcPaymentInfo } from "../../../../../../lib/bmc/types";
import { registerForClass, type RegisterState } from "./actions";

function formatRupiah(value: number) {
  return `Rp ${value.toLocaleString("id-ID")}`;
}

const chipClass = (active: boolean) =>
  `px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
    active
      ? "bg-surau-blue text-white border-surau-blue"
      : "bg-white text-gray-600 border-gray-300 hover:border-surau-blue"
  }`;

export default function RegisterModal({
  classId,
  className,
  paymentInfo,
  minInfaq,
  infaqOptions,
  allowFree,
  onClose,
}: {
  classId: string;
  className: string;
  paymentInfo: BmcPaymentInfo;
  minInfaq: number;
  infaqOptions: number[];
  allowFree: boolean;
  onClose: () => void;
}) {
  const [state, formAction, isPending] = useActionState<RegisterState, FormData>(
    registerForClass,
    null
  );

  const [step, setStep] = useState<1 | 2>(1);
  const [stepError, setStepError] = useState<string | null>(null);

  // --- Section 1 state ---
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [amount, setAmount] = useState<number | "">(infaqOptions[0] ?? minInfaq);
  const [customAmount, setCustomAmount] = useState(false);
  const [reason, setReason] = useState("");

  // --- Section 2 state ---
  const [paymentMethod, setPaymentMethod] = useState<"qris" | "bsi">("qris");
  const [fileError, setFileError] = useState<string | null>(null);
  const [sameAsName, setSameAsName] = useState(false);
  const [senderAccountName, setSenderAccountName] = useState("");
  const [qrisPreviewOpen, setQrisPreviewOpen] = useState(false);

  // --- Pernyataan sebelum kirim (wajib dicentang keduanya) ---
  const [confirmDataCorrect, setConfirmDataCorrect] = useState(false);
  const [confirmResponsible, setConfirmResponsible] = useState(false);
  const allConfirmed = confirmDataCorrect && confirmResponsible;

  const confirmationChecks = (
    <div className="flex flex-col gap-3 bg-surau-cream rounded-xl p-4">
      <label className="flex items-start gap-2.5 text-sm text-slate-700 cursor-pointer">
        <input
          type="checkbox"
          name="confirm_data_correct"
          checked={confirmDataCorrect}
          onChange={(e) => setConfirmDataCorrect(e.target.checked)}
          className="mt-0.5 w-4 h-4 shrink-0 rounded border-gray-300 text-surau-blue focus:ring-surau-blue"
        />
        Saya sudah memeriksa dan memastikan data yang saya isi sudah benar.
      </label>
      <label className="flex items-start gap-2.5 text-sm text-slate-700 cursor-pointer">
        <input
          type="checkbox"
          name="confirm_responsible"
          checked={confirmResponsible}
          onChange={(e) => setConfirmResponsible(e.target.checked)}
          className="mt-0.5 w-4 h-4 shrink-0 rounded border-gray-300 text-surau-blue focus:ring-surau-blue"
        />
        Saya bertanggung jawab penuh atas kebenaran data yang saya berikan.
      </label>
    </div>
  );
  const [accountCopied, setAccountCopied] = useState(false);

  const handleCopyAccount = async () => {
    try {
      await navigator.clipboard.writeText(paymentInfo.bsi_account_number);
      setAccountCopied(true);
      setTimeout(() => setAccountCopied(false), 2000);
    } catch {
      // clipboard tidak tersedia, abaikan
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    setFileError(null);
    if (file && file.size > 1024 * 1024) {
      setFileError("Ukuran gambar maksimal 1MB. Silakan pilih file lain.");
      e.target.value = "";
    }
  };

  // Rp0 = daftar gratis: tidak perlu langkah Pembayaran / bukti bayar
  const isFree = allowFree && amount === 0;

  // Validasi langkah 1. Mengembalikan pesan error, atau null kalau valid.
  const validateStep1 = () => {
    if (!name.trim() || !phone.trim() || !reason.trim() || amount === "" || Number(amount) < 0) {
      return "Mohon lengkapi Nama, No. WA, Komitmen Infaq, dan Alasan terlebih dahulu.";
    }
    if (isFree) return null;
    if (Number(amount) < minInfaq) {
      return allowFree
        ? `Nominal infaq minimal ${formatRupiah(minInfaq)}, atau pilih Gratis (Rp0).`
        : `Nominal infaq minimal ${formatRupiah(minInfaq)}.`;
    }
    return null;
  };

  const goToStep2 = () => {
    const error = validateStep1();
    setStepError(error);
    if (!error) setStep(2);
  };

  // Daftar gratis: langsung submit dari langkah 1
  const handleFreeSubmit = (e: React.MouseEvent<HTMLButtonElement>) => {
    const error = validateStep1();
    setStepError(error);
    if (error) e.preventDefault();
  };

  const effectiveSenderName = sameAsName ? name : senderAccountName;

  if (state?.success) {
    return (
      <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4" onClick={onClose}>
        <div
          className="bg-white rounded-3xl p-6 sm:p-8 max-w-sm w-full text-center shadow-2xl"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="w-14 h-14 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
            <svg className="w-7 h-7 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
            </svg>
          </div>
          <h3 className="text-lg font-bold text-slate-900 mb-2">Pendaftaran Terkirim</h3>
          <p className="text-sm text-gray-500 mb-6">{state.message}</p>
          <button
            type="button"
            onClick={onClose}
            className="w-full bg-surau-blue hover:bg-blue-800 text-white font-bold py-3 rounded-xl transition-colors"
          >
            Tutup
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-0 sm:p-4 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="bg-white w-full max-w-lg min-h-screen sm:min-h-0 sm:my-8 sm:rounded-3xl shadow-2xl relative flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 z-10"
          aria-label="Tutup"
        >
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <form action={formAction} className="p-5 sm:p-8 flex flex-col gap-5 flex-1">
          <div>
            <h3 className="text-lg sm:text-xl font-bold text-slate-900 pr-8">Daftar Kelas</h3>
            <p className="text-sm text-gray-500">{className}</p>
          </div>

          {/* Step indicator */}
          <div className="flex items-center gap-2">
            {(isFree ? [1] : [1, 2]).map((s) => (
              <div key={s} className="flex items-center gap-2 flex-1">
                <div
                  className={`w-7 h-7 shrink-0 rounded-full flex items-center justify-center text-xs font-bold ${
                    step === s ? "bg-surau-blue text-white" : step > s ? "bg-surau-blue/20 text-surau-blue" : "bg-gray-100 text-gray-400"
                  }`}
                >
                  {s}
                </div>
                <span className={`text-xs font-semibold ${step === s ? "text-surau-blue" : "text-gray-400"}`}>
                  {s === 1 ? "Data Diri" : "Pembayaran"}
                </span>
                {s === 1 && !isFree && <div className={`flex-1 h-0.5 ${step > 1 ? "bg-surau-blue" : "bg-gray-100"}`} />}
              </div>
            ))}
          </div>

          <input type="hidden" name="class_id" value={classId} />
          <input type="hidden" name="name" value={name} />
          <input type="hidden" name="phone" value={phone} />
          <input type="hidden" name="infaq_amount" value={amount} />
          <input type="hidden" name="reason" value={reason} />
          <input type="hidden" name="payment_method" value={isFree ? "free" : paymentMethod} />
          <input type="hidden" name="sender_account_name" value={isFree ? "" : effectiveSenderName} />

          {/* ===== SECTION 1 ===== */}
          <div className={step === 1 ? "flex flex-col gap-5" : "hidden"}>
            <div>
              <label className="text-sm font-semibold text-slate-700 block mb-1.5">Nama Lengkap</label>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-surau-blue text-sm"
              />
            </div>

            <div>
              <label className="text-sm font-semibold text-slate-700 block mb-1.5">No. WhatsApp</label>
              <input
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                type="tel"
                placeholder="08xxxxxxxxxx"
                className="w-full px-4 py-2.5 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-surau-blue text-sm"
              />
            </div>

            <div>
              <label className="text-sm font-semibold text-slate-700 block mb-1.5">Komitmen Infaq</label>
              <div className="flex flex-wrap gap-2 mb-2">
                {allowFree && (
                  <button
                    type="button"
                    onClick={() => {
                      setAmount(0);
                      setCustomAmount(false);
                    }}
                    className={chipClass(!customAmount && amount === 0)}
                  >
                    Gratis (Rp0)
                  </button>
                )}
                {infaqOptions.map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => {
                      setAmount(preset);
                      setCustomAmount(false);
                    }}
                    className={chipClass(!customAmount && amount === preset)}
                  >
                    {formatRupiah(preset)}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => {
                    setCustomAmount(true);
                    setAmount("");
                  }}
                  className={chipClass(customAmount)}
                >
                  Lainnya
                </button>
              </div>
              {customAmount && (
                <input
                  type="number"
                  min={allowFree ? 0 : minInfaq}
                  value={amount}
                  onChange={(e) => setAmount(e.target.value ? Number(e.target.value) : "")}
                  placeholder={`Minimal ${formatRupiah(minInfaq)}`}
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-surau-blue text-sm"
                />
              )}
              {isFree && (
                <p className="text-xs text-green-700 bg-green-50 rounded-lg px-3 py-2 mt-1">
                  Kelas ini bisa diikuti gratis. Tidak perlu upload bukti bayar, langsung kirim pendaftaran.
                </p>
              )}
            </div>

            <div>
              <label className="text-sm font-semibold text-slate-700 block mb-1.5">Alasan Mengikuti Kelas</label>
              <textarea
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                rows={3}
                className="w-full px-4 py-2.5 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-surau-blue text-sm"
              />
            </div>

            {stepError && <p className="text-sm text-red-600 font-medium">{stepError}</p>}
            {isFree && confirmationChecks}
            {isFree && state && !state.success && (
              <p className="text-sm text-red-600 font-medium">{state.message}</p>
            )}

            {isFree ? (
              <button
                type="submit"
                onClick={handleFreeSubmit}
                disabled={isPending || !allConfirmed}
                className="w-full bg-surau-new-yellow hover:bg-yellow-400 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-surau-new-yellow text-surau-blue font-bold py-3.5 rounded-xl shadow-md transition-colors"
              >
                {isPending ? "Mengirim..." : "Kirim Pendaftaran"}
              </button>
            ) : (
              <button
                type="button"
                onClick={goToStep2}
                className="w-full bg-surau-blue hover:bg-blue-800 text-white font-bold py-3.5 rounded-xl shadow-md transition-colors"
              >
                Lanjut ke Pembayaran
              </button>
            )}
          </div>

          {/* ===== SECTION 2 ===== */}
          <div className={step === 2 ? "flex flex-col gap-5" : "hidden"}>
            <div>
              <label className="text-sm font-semibold text-slate-700 block mb-1.5">Metode Pembayaran</label>
              <div className="flex gap-2 mb-3">
                <button
                  type="button"
                  onClick={() => setPaymentMethod("qris")}
                  className={`flex-1 px-3 py-2 rounded-xl text-sm font-semibold border transition-colors ${
                    paymentMethod === "qris"
                      ? "bg-surau-blue text-white border-surau-blue"
                      : "bg-white text-gray-600 border-gray-300 hover:border-surau-blue"
                  }`}
                >
                  QRIS
                </button>
                <button
                  type="button"
                  onClick={() => setPaymentMethod("bsi")}
                  className={`flex-1 px-3 py-2 rounded-xl text-sm font-semibold border transition-colors ${
                    paymentMethod === "bsi"
                      ? "bg-surau-blue text-white border-surau-blue"
                      : "bg-white text-gray-600 border-gray-300 hover:border-surau-blue"
                  }`}
                >
                  BSI (Transfer)
                </button>
              </div>

              {paymentMethod === "qris" ? (
                <div className="bg-surau-cream rounded-xl p-4 flex flex-col items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setQrisPreviewOpen(true)}
                    className="relative w-36 sm:w-40 aspect-[908/1280] rounded-lg overflow-hidden border border-gray-200 cursor-zoom-in group"
                  >
                    <Image src={paymentInfo.qris_image} alt="QRIS BMC University" fill className="object-cover transition-transform duration-300 group-hover:scale-105" sizes="160px" />
                    <span className="absolute bottom-1.5 right-1.5 bg-black/50 text-white text-[9px] font-semibold px-2 py-0.5 rounded-full flex items-center gap-1">
                      <svg className="w-2.5 h-2.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35M17 10a7 7 0 11-14 0 7 7 0 0114 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" d="M10 7v6M7 10h6" />
                      </svg>
                      Perbesar
                    </span>
                  </button>
                  <p className="text-xs text-gray-500 text-center">Ketuk gambar untuk memperbesar, lalu scan QRIS untuk membayar infaq.</p>
                </div>
              ) : (
                <div className="bg-surau-cream rounded-xl p-4">
                  <div className="flex items-center gap-2 mb-1.5 justify-center">
                    <span className="relative flex items-center justify-center w-9 h-7 shrink-0">
                      <Image src="/bsi-icon.png" alt="Logo BSI" fill className="object-contain" sizes="36px" />
                    </span>
                    <p className="text-xs text-gray-500 font-semibold">Bank Syariah Indonesia (BSI)</p>
                  </div>
                  <div className="flex items-center justify-center gap-3">
                    <span className="font-extrabold text-slate-900 text-lg tracking-wider">
                      {paymentInfo.bsi_account_number}
                    </span>
                    <button
                      type="button"
                      onClick={handleCopyAccount}
                      className={`shrink-0 font-semibold text-xs px-3 py-1.5 rounded-full transition-colors flex items-center gap-1.5 ${
                        accountCopied ? "bg-green-100 text-green-700" : "bg-surau-blue/10 text-surau-blue hover:bg-surau-blue/20"
                      }`}
                    >
                      {accountCopied ? (
                        <>
                          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                          </svg>
                          Tersalin
                        </>
                      ) : (
                        "Salin"
                      )}
                    </button>
                  </div>
                  <p className="text-xs text-gray-500 mt-1 text-center">a.n. {paymentInfo.bsi_account_name}</p>
                </div>
              )}
            </div>

            <div>
              <label className="text-sm font-semibold text-slate-700 block mb-1.5">Bukti Kirim Infaq</label>
              <input
                type="file"
                name="proof_image"
                accept="image/png,image/jpeg,image/webp"
                onChange={handleFileChange}
                className="w-full text-sm file:mr-3 file:py-2 file:px-4 file:rounded-full file:border-0 file:bg-surau-blue/10 file:text-surau-blue file:font-semibold file:text-xs"
              />
              <p className="text-xs text-gray-400 mt-1">Maksimal 1MB, format PNG/JPEG/WEBP.</p>
              {fileError && <p className="text-xs text-red-600 mt-1">{fileError}</p>}
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-sm font-semibold text-slate-700">Nama Rekening Pengirim</label>
                <label className="flex items-center gap-1.5 text-xs text-gray-500 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={sameAsName}
                    onChange={(e) => setSameAsName(e.target.checked)}
                    className="rounded border-gray-300 text-surau-blue focus:ring-surau-blue w-3.5 h-3.5"
                  />
                  Sama dengan nama pendaftar
                </label>
              </div>
              <input
                value={sameAsName ? name : senderAccountName}
                onChange={(e) => setSenderAccountName(e.target.value)}
                disabled={sameAsName}
                placeholder="Nama sesuai rekening/QRIS pengirim"
                className="w-full px-4 py-2.5 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-surau-blue text-sm disabled:bg-gray-100 disabled:text-gray-500"
              />
            </div>

            {!isFree && confirmationChecks}

            {state && !state.success && (
              <p className="text-sm text-red-600 font-medium">{state.message}</p>
            )}

            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold py-3.5 rounded-xl transition-colors"
              >
                Kembali
              </button>
              <button
                type="submit"
                disabled={isPending || !!fileError || !allConfirmed}
                className="flex-[2] bg-surau-new-yellow hover:bg-yellow-400 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-surau-new-yellow text-surau-blue font-bold py-3.5 rounded-xl shadow-md transition-colors"
              >
                {isPending ? "Mengirim..." : "Kirim Pendaftaran"}
              </button>
            </div>
          </div>
        </form>
      </div>

      {qrisPreviewOpen && (
        <div
          className="fixed inset-0 z-[60] bg-black/80 flex items-center justify-center p-6"
          onClick={(e) => {
            e.stopPropagation();
            setQrisPreviewOpen(false);
          }}
        >
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setQrisPreviewOpen(false);
            }}
            className="absolute top-5 right-5 text-white/80 hover:text-white bg-white/10 hover:bg-white/20 rounded-full p-2 transition-colors"
            aria-label="Tutup preview"
          >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
          <div className="relative w-full max-w-sm aspect-[908/1280]" onClick={(e) => e.stopPropagation()}>
            <Image src={paymentInfo.qris_image} alt="QRIS BMC University" fill className="object-contain rounded-2xl" sizes="90vw" />
          </div>
        </div>
      )}
    </div>
  );
}
