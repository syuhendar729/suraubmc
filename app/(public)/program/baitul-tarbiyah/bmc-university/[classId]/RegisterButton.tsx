"use client";

import { useState } from "react";
import type { BmcPaymentInfo } from "../../../../../../lib/bmc/types";
import RegisterModal from "./RegisterModal";

export default function RegisterButton({
  classId,
  className,
  paymentInfo,
  minInfaq,
  infaqOptions,
  allowFree,
}: {
  classId: string;
  className: string;
  paymentInfo: BmcPaymentInfo;
  minInfaq: number;
  infaqOptions: number[];
  allowFree: boolean;
}) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="block w-full text-center bg-surau-new-yellow hover:bg-yellow-400 text-surau-blue font-bold px-8 py-3.5 rounded-full shadow-md transition-transform hover:-translate-y-1 mb-6"
      >
        Daftar
      </button>
      {open && (
        <RegisterModal
          classId={classId}
          className={className}
          paymentInfo={paymentInfo}
          minInfaq={minInfaq}
          infaqOptions={infaqOptions}
          allowFree={allowFree}
          onClose={() => setOpen(false)}
        />
      )}
    </>
  );
}
