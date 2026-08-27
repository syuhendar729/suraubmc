import ProgramIcon from "../program/ProgramIcon";
import CopyableAccount from "./CopyableAccount";
import QrisImage from "./QrisImage";
import { donationData } from "../data/donationData";

export default function DonationPage() {
  return (
    <div className="bg-surau-cream text-slate-900 min-h-screen">
      <section className="py-20 px-4 md:px-12 lg:px-20">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="inline-block bg-surau-blue/10 text-surau-blue font-bold text-xs px-4 py-1.5 rounded-full mb-6">
            {donationData.header.badge}
          </span>
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6">
            {donationData.header.title}
          </h1>
          <p className="text-gray-500 text-base md:text-lg leading-relaxed">
            {donationData.header.description}
          </p>
        </div>

        <div className="max-w-6xl mx-auto flex flex-col gap-8">
          {donationData.categories.map((category) => (
            <div
              key={category.id}
              id={category.id}
              className="scroll-mt-24 bg-white rounded-[2rem] shadow-sm border border-gray-100 p-6 md:p-10 flex flex-col md:flex-row gap-8 md:gap-12 items-center"
            >
              {/* QRIS */}
              <div
                className={`w-full md:w-2/5 flex justify-center ${
                  category.imagePosition === "right" ? "md:order-2" : ""
                }`}
              >
                <QrisImage
                  src={category.qrisImage}
                  alt={`QRIS ${category.title} Surau BMC`}
                />
              </div>

              {/* Info & Rekening */}
              <div className={`w-full md:w-3/5 ${category.imagePosition === "right" ? "md:order-1" : ""}`}>
                <div className="bg-surau-blue w-12 h-12 rounded-xl flex items-center justify-center mb-4 shadow-md">
                  <ProgramIcon name={category.iconName} className="w-6 h-6 text-white" />
                </div>
                <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 mb-3">
                  {category.title}
                </h2>
                <p className="text-gray-500 leading-relaxed mb-6">
                  {category.description}
                </p>

                <p className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">
                  Scan QRIS atau transfer manual
                </p>
                <CopyableAccount
                  bankName={category.bank.name}
                  accountNumber={category.bank.accountNumber}
                  accountName={category.bank.accountName}
                />
              </div>
            </div>
          ))}
        </div>

        <p className="max-w-6xl mx-auto text-center text-xs text-gray-400 mt-8">
          *Nomor rekening di atas masih bersifat sementara (dummy), akan diperbarui dengan nomor resmi Surau BMC.
        </p>
      </section>
    </div>
  );
}
