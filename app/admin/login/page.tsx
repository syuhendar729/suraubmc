"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "../../../lib/supabase/client";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const supabase = createClient();
    const { error } = await supabase.auth.signInWithPassword({ email, password });

    if (error) {
      setError("Email atau kata sandi salah.");
      setLoading(false);
      return;
    }

    router.push("/admin/dashboard");
    router.refresh();
  };

  return (
    <div className="min-h-screen bg-surau-blue flex items-center justify-center p-4 font-sans">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-md p-8 md:p-10">
        <div className="flex flex-col items-center text-center mb-8">
          <div className="bg-white rounded-xl mb-4 p-2 shadow-md border border-gray-100">
            <Image
              src="/logo2.png"
              alt="Logo Surau BMC"
              width={64}
              height={22}
              className="h-10 w-auto object-contain"
            />
          </div>
          <h1 className="text-2xl md:text-3xl font-extrabold text-surau-blue">
            Admin Surau BMC
          </h1>
          <p className="text-gray-500 text-sm mt-2">
            Silakan masuk untuk mengelola konten website
          </p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <div className="flex flex-col gap-2">
            <label className="text-sm font-semibold text-surau-blue" htmlFor="email">
              Email
            </label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-surau-blue focus:border-transparent transition-all bg-gray-50 focus:bg-white"
              placeholder="Masukkan email Anda"
              required
            />
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-sm font-semibold text-surau-blue" htmlFor="password">
              Kata Sandi
            </label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-surau-blue focus:border-transparent transition-all bg-gray-50 focus:bg-white"
              placeholder="Masukkan kata sandi"
              required
            />
          </div>

          {error && (
            <p className="text-sm text-red-600 font-medium -mt-2">{error}</p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-surau-new-yellow hover:bg-yellow-400 disabled:opacity-60 text-surau-blue font-bold py-3.5 rounded-xl transition-all shadow-lg hover:shadow-xl mt-2"
          >
            {loading ? "Memproses..." : "Masuk ke Dashboard"}
          </button>
        </form>

        <div className="mt-8 text-center border-t border-gray-100 pt-6">
          <Link
            href="/"
            className="text-sm text-gray-500 hover:text-surau-blue transition-colors flex items-center justify-center gap-2 font-medium"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Kembali ke Beranda
          </Link>
        </div>
      </div>
    </div>
  );
}
