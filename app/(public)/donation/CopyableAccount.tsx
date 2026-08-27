"use client";
// File: src/app/donation/CopyableAccount.tsx
// Kartu nomor rekening yang bisa disalin sekali klik, biar gampang di-paste ke m-banking.

import { useState } from "react";
import Image from "next/image";

export default function CopyableAccount({
  bankName,
  accountNumber,
  accountName,
}: {
  bankName: string;
  accountNumber: string;
  accountName: string;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(accountNumber);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // clipboard tidak tersedia, abaikan
    }
  };

  return (
    <div className="bg-surau-cream rounded-2xl p-4 border border-gray-100">
      <div className="flex items-center gap-2 mb-1">
        <span className="relative flex items-center justify-center w-9 h-7 shrink-0">
          <Image
            src="/bsi-icon.png"
            alt="Logo BSI"
            fill
            className="object-contain"
            sizes="36px"
          />
        </span>
        <p className="text-xs text-gray-500 font-semibold">{bankName}</p>
      </div>
      <div className="flex items-center justify-between gap-3">
        <span className="font-extrabold text-slate-900 text-lg md:text-xl tracking-wider">
          {accountNumber}
        </span>
        <button
          type="button"
          onClick={handleCopy}
          className={`shrink-0 font-semibold text-xs px-3.5 py-2 rounded-full transition-colors flex items-center gap-1.5 ${
            copied
              ? "bg-green-100 text-green-700"
              : "bg-surau-blue/10 text-surau-blue hover:bg-surau-blue/20"
          }`}
        >
          {copied ? (
            <>
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
              </svg>
              Tersalin
            </>
          ) : (
            <>
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 17.25v3.375c0 .621-.504 1.125-1.125 1.125h-9.75a1.125 1.125 0 01-1.125-1.125V7.875c0-.621.504-1.125 1.125-1.125H6.75a9.06 9.06 0 011.5.124m7.5 10.376h3.375c.621 0 1.125-.504 1.125-1.125V11.25c0-4.46-3.243-8.161-7.5-8.876a9.06 9.06 0 00-1.5-.124H9.375c-.621 0-1.125.504-1.125 1.125v3.5m7.5 10.375H9.375a1.125 1.125 0 01-1.125-1.125v-9.25m12 6.625v-1.875a3.375 3.375 0 00-3.375-3.375h-1.5a1.125 1.125 0 01-1.125-1.125v-1.5a3.375 3.375 0 00-3.375-3.375H9.75" />
              </svg>
              Salin
            </>
          )}
        </button>
      </div>
      <p className="text-xs text-gray-500 mt-1.5">a.n. {accountName}</p>
    </div>
  );
}
