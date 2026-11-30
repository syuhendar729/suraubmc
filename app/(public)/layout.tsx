import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Navbar from '../components/Navbar';
import "../globals.css";

// 1. Ganti import dari Roboto menjadi Lora
import { Lora } from 'next/font/google';
import Footer from "../components/Footer";
import { getBmcClasses } from "../../lib/bmc/queries";

// 2. Konfigurasi font Lora
// Karena Lora adalah variable font, kita cukup menentukan subsetnya saja
const lora = Lora({
  subsets: ['latin'],
  display: 'swap',
});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Surau BMC | Company Profile",
  description: "Surau BMC Company Profile Site",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Daftar kelas BMC University untuk menu "Kelas" di navbar.
  // Kalau gagal ambil dari Supabase, navbar tetap tampil tanpa daftar kelas.
  const kelasMenu = await getBmcClasses()
    .then((classes) => classes.map(({ id, title, category }) => ({ id, title, category })))
    .catch(() => []);

  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className={`${lora.className} min-h-full flex flex-col`}>
        <Navbar kelasMenu={kelasMenu} />
        {children}
        <Footer />
      </body>
    </html>
  );
}
