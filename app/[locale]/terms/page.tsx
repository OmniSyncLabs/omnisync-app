"use client";

import { useParams } from "next/navigation";
import Link from "next/link";

export default function TermsPage() {
  const params = useParams();
  const isEn = (params?.locale as string) === "en";
  const locale = isEn ? "en" : "tr";

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 py-12 px-4">
      <div className="max-w-3xl mx-auto bg-slate-900/80 border border-slate-800 rounded-2xl p-8 space-y-6">
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <h1 className="text-2xl font-bold text-white">
            {isEn ? "Terms of Service" : "Kullanım Koşulları"}
          </h1>
          <Link href={`/${locale}`} className="text-xs text-cyan-400 hover:underline">
            {isEn ? "← Back to App" : "← Uygulamaya Dön"}
          </Link>
        </div>

        {isEn ? (
          <div className="space-y-4 text-sm text-slate-300 leading-relaxed">
            <p className="text-slate-400 text-xs">Last updated: December 2026</p>
            <h2 className="text-white font-semibold text-base">1. Acceptance of Terms</h2>
            <p>By creating an account or using OmniSync, you agree to comply with these Terms of Service.</p>
            <h2 className="text-white font-semibold text-base">2. Accounts & Security</h2>
            <p>You are responsible for maintaining the confidentiality of your login credentials and for all activities occurring under your account.</p>
            <h2 className="text-white font-semibold text-base">3. Subscriptions & Billing</h2>
            <p>Paid plans (Pro / Plus) are billed via Lemon Squeezy. You may cancel or downgrade your subscription at any time from your account settings.</p>
            <h2 className="text-white font-semibold text-base">4. Acceptable Use</h2>
            <p>Users may not abuse the platform, attempt unauthorized access, or disrupt the experience of other users in Social Party rooms.</p>
          </div>
        ) : (
          <div className="space-y-4 text-sm text-slate-300 leading-relaxed">
            <p className="text-slate-400 text-xs">Son güncelleme: Aralık 2026</p>
            <h2 className="text-white font-semibold text-base">1. Koşulların Kabulü</h2>
            <p>OmniSync hesabı oluşturarak veya hizmeti kullanarak bu Kullanım Koşulları&apos;nı kabul etmiş sayılırsınız.</p>
            <h2 className="text-white font-semibold text-base">2. Hesap ve Güvenlik</h2>
            <p>Giriş bilgilerinizin gizliliğini korumaktan ve hesabınız üzerinden gerçekleştirilen tüm işlemlerden siz sorumlusunuz.</p>
            <h2 className="text-white font-semibold text-base">3. Abonelik ve Ödemeler</h2>
            <p>Ücretli planlar (Pro / Plus) Lemon Squeezy üzerinden faturalandırılır. Aboneliğinizi dilediğiniz zaman hesap ayarlarınızdan iptal edebilir veya düşürebilirsiniz.</p>
            <h2 className="text-white font-semibold text-base">4. Kullanım Kuralları</h2>
            <p>Kullanıcılar platformu kötüye kullanamaz, yetkisiz erişim girişiminde bulunamaz veya Social Party odalarında diğer kullanıcıların deneyimini bozamaz.</p>
          </div>
        )}
      </div>
    </div>
  );
}
