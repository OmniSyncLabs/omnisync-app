"use client";

import { useState } from "react";
import { useRouter, useParams } from "next/navigation";
import { supabase } from "@/lib/supabase";
import Link from "next/link";

export default function ResetPasswordPage() {
  const router = useRouter();
  const params = useParams();
  const locale = (params?.locale as string) === "en" ? "en" : "tr";

  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  const isEn = locale === "en";

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");
    setSuccessMsg("");

    if (password.length < 8) {
      setErrorMsg(isEn ? "Password must be at least 8 characters." : "Şifre en az 8 karakter olmalıdır.");
      return;
    }
    if (password !== confirm) {
      setErrorMsg(isEn ? "Passwords do not match." : "Şifreler eşleşmiyor.");
      return;
    }

    setLoading(true);
    const { error } = await supabase.auth.updateUser({ password });

    if (error) {
      setErrorMsg(error.message);
      setLoading(false);
      return;
    }

    setSuccessMsg(
      isEn
        ? "Password updated! Redirecting to login..."
        : "Şifren güncellendi! Giriş sayfasına yönlendiriliyorsun..."
    );
    setLoading(false);
    setTimeout(() => router.push(`/${locale}`), 2000);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-950 text-white p-4">
      <div className="w-full max-w-md bg-slate-900/90 border border-slate-800 rounded-2xl p-8 shadow-2xl space-y-5">
        <div className="text-center">
          <h1 className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            OmniSync
          </h1>
          <p className="text-slate-400 text-sm mt-2">
            {isEn ? "Set your new password" : "Yeni şifreni belirle"}
          </p>
        </div>

        {errorMsg && (
          <div className="p-3 bg-red-500/10 border border-red-500/30 rounded-lg text-red-400 text-xs">
            {errorMsg}
          </div>
        )}
        {successMsg && (
          <div className="p-3 bg-emerald-500/10 border border-emerald-500/30 rounded-lg text-emerald-400 text-xs">
            {successMsg}
          </div>
        )}

        <form onSubmit={handleUpdate} className="space-y-4">
          <input
            type="password"
            required
            minLength={8}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder={isEn ? "New password (min 8 chars)" : "Yeni şifre (en az 8 karakter)"}
            className="w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-xl focus:outline-none focus:border-cyan-500 text-sm"
          />
          <input
            type="password"
            required
            minLength={8}
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
            placeholder={isEn ? "Confirm new password" : "Yeni şifreyi tekrar gir"}
            className="w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-xl focus:outline-none focus:border-cyan-500 text-sm"
          />
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-semibold rounded-xl text-sm transition disabled:opacity-50 cursor-pointer"
          >
            {loading
              ? isEn ? "Updating..." : "Güncelleniyor..."
              : isEn ? "Update Password" : "Şifreyi Güncelle"}
          </button>
        </form>

        <div className="text-center text-xs text-slate-400">
          <Link href={`/${locale}`} className="text-cyan-400 hover:underline">
            {isEn ? "Back to Login" : "Giriş Ekranına Dön"}
          </Link>
        </div>
      </div>
    </div>
  );
}
