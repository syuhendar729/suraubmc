import { getContactInfo } from "../../../../lib/contact/queries";
import ContactForm from "./ContactForm";

export default async function ContactAdminPage() {
  const contact = await getContactInfo();

  return (
    <div>
      <h1 className="text-2xl font-extrabold text-slate-900 mb-1">Kontak</h1>
      <p className="text-gray-500 text-sm mb-6">
        Kelola link WhatsApp, Instagram, dan peta lokasi yang tampil di halaman Kontak.
      </p>
      <ContactForm initial={contact} />
    </div>
  );
}
