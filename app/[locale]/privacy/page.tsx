"use client";

import { useParams } from "next/navigation";
import Link from "next/link";

export default function PrivacyPage() {
  const params = useParams();
  const isEn = (params?.locale as string) === "en";
  const locale = isEn ? "en" : "tr";

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 py-12 px-4">
      <div className="max-w-3xl mx-auto bg-slate-900/80 border border-slate-800 rounded-2xl p-8 space-y-6">
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <h1 className="text-2xl font-bold text-white">
            {isEn ? "Privacy Policy" : "Gizlilik Politikası"}
          </h1>
          <Link href={`/${locale}`} className="text-xs text-cyan-400 hover:underline">
            {isEn ? "← Back to App" : "← Uygulamaya Dön"}
          </Link>
        </div>

        {isEn ? (
          <div className="space-y-4 text-sm text-slate-300 leading-relaxed">
            <p className="text-slate-400 text-xs">Last updated: December 2026</p>
            <h2 className="text-white font-semibold text-base">1. Information We Collect</h2>
            <p>OmniSync collects your email address, full name, and account preferences when you register via email or Google OAuth. Payments are processed securely through Lemon Squeezy; we do not store your credit card details.</p>
            <h2 className="text-white font-semibold text-base">2. How We Use Your Data</h2>
            <p>Your data is used solely to provide personalized planning, focus tracking, subscription management, and account security notifications.</p>
            <h2 className="text-white font-semibold text-base">3. Data Security & Storage</h2>
            <p>All authentication and database records are securely managed via Supabase with encrypted connections. You may request deletion of your account and associated data at any time.</p>
            <h2 className="text-white font-semibold text-base">4. Contact</h2>
            <p>For privacy inquiries, please contact our support team through your OmniSync account dashboard.</p>
          </div>
        ) : (
          <div className="space-y-4 text-sm text-slate-300 leading-relaxed">
            <p className="text-slate-400 text-xs">Son güncelleme: Aralık 2026</p>
            <h2 className="text-white font-semibold text-base">1. Toplanan Veriler</h2>
            <p>OmniSync, e-posta veya Google OAuth ile kayıt olduğunuzda e-posta adresinizi, ad-soyad bilginizi ve uygulama tercihlerinizi toplar. Ödeme işlemleri Lemon Squeezy üzerinden güvenle gerçekleştirilir; kart bilgileriniz tarafımızca saklanmaz.</p>
            <h2 className="text-white font-semibold text-base">2. Verilerin Kullanım Amacı</h2>
            <p>Verileriniz yalnızca kişiselleştirilmiş planlama, odak takibi, abonelik yönetimi ve hesap güvenliği bildirimleri amacıyla kullanılır.</p>
            <h2 className="text-white font-semibold text-base">3. Veri Güvenliği</h2>
            <p>Tüm kimlik doğrulama ve veritabanı kayıtları şifreli bağlantılarla Supabase altyapısında saklanır. Hesabınızın ve verilerinizin silinmesini dilediğiniz zaman talep edebilirsiniz.</p>
            <h2 className="text-white font-semibold text-base">4. İletişim</h2>
            <p>Gizlilik ile ilgili sorularınız için OmniSync hesabınızdaki destek kanallarından bize ulaşabilirsiniz.</p>
          </div>
        )}
      </div>
    </div>
  );
}
