import { getBmcPaymentInfo } from "../../../../../lib/bmc/queries";
import PaymentInfoForm from "./PaymentInfoForm";

export default async function BmcPaymentInfoAdminPage() {
  const paymentInfo = await getBmcPaymentInfo();

  return (
    <div>
      <h1 className="text-2xl font-extrabold text-slate-900 mb-1">Info Pembayaran</h1>
      <p className="text-gray-500 text-sm mb-6">
        Kelola QRIS dan rekening BSI untuk pembayaran infaq kelas BMC University.
      </p>
      <PaymentInfoForm initial={paymentInfo} />
    </div>
  );
}
