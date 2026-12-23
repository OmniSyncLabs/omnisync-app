"use client";

import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import Link from "next/link";
import { supabase } from "@/lib/supabase";

export default function PricingPage() {
  const router = useRouter();
  const params = useParams();
  const locale = (params?.locale as string) || "tr";
  const isTr = locale === "tr";

  const [isAnnual, setIsAnnual] = useState<boolean>(false);
  const [userPlan, setUserPlan] = useState<string>("free");
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [userId, setUserId] = useState<string | null>(null);
  const [loadingPlan, setLoadingPlan] = useState<string | null>(null);

  useEffect(() => {
    const loadUser = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (session?.user) {
        setUserPlan(session.user.user_metadata?.plan || "free");
        setUserEmail(session.user.email || null);
        setUserId(session.user.id);
      }
    };
    loadUser();
  }, []);

  const handleSelectPlan = async (targetPlan: "free" | "pro" | "plus") => {
    setLoadingPlan(targetPlan);

    if (targetPlan === "free") {
      if (userId) {
        router.push(`/${locale}/dashboard`);
      } else {
        router.push(`/${locale}`);
      }
      return;
    }

    let checkoutUrl = "";
    if (targetPlan === "plus") {
      checkoutUrl = isAnnual
        ? "https://omnisync-app.lemonsqueezy.com/checkout/buy/f46fcc91-f89d-4419-8b64-e9cf3675ee03"
        : "https://omnisync-app.lemonsqueezy.com/checkout/buy/7b45f0a0-e3ca-4226-a670-edd5bd97005b";
    } else if (targetPlan === "pro") {
      checkoutUrl = isAnnual
        ? "https://omnisync-app.lemonsqueezy.com/checkout/buy/35c297b5-7c8a-41ee-a663-f566dae85e2a"
        : "https://omnisync-app.lemonsqueezy.com/checkout/buy/0e12cb09-c14a-4cdd-aa67-c9bd6f6f6917";
    }

    const validEmailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (userId && userEmail && validEmailRegex.test(userEmail.trim())) {
      checkoutUrl += `?checkout[email]=${encodeURIComponent(userEmail.trim())}&checkout[custom][user_id]=${userId}`;
    }

    window.location.href = checkoutUrl;
  };

  const t = {
    badge: isTr ? "ŞEFFAF FİYATLANDIRMA" : "SIMPLE PRICING",
    title: isTr ? "Ritmine Uygun Planı Seç" : "Choose the Plan That Fits Your Rhythm",
    subtitle: isTr
      ? "Sirkadiyen ritmini ve zihinsel odak performansını yapay zeka ile optimize et. İstediğin zaman iptal et."
      : "Optimize your circadian rhythm and mental focus with AI. Cancel anytime.",
    monthly: isTr ? "Aylık" : "Monthly",
    annual: isTr ? "Yıllık" : "Annual",
    save20: isTr ? "%20 Tasarruf" : "Save 20%",
    perMonth: isTr ? "/ ay" : "/ month",
    active: isTr ? "Mevcut Planın" : "Active Plan",
    mostPopular: isTr ? "EN POPÜLER" : "★ MOST POPULAR",
    backHome: isTr ? "← Panele Dön" : "← Back to Dashboard",
    loginBtn: isTr ? "Giriş Yap" : "Log In",

    basicTitle: "BASIC",
    basicDesc: isTr ? "Günlük rutinlerini başlatmak için ideal." : "Ideal for starting your daily routines.",
    basicBtn: isTr ? "Ücretsiz Başla" : "Start for Free",
    basicF1: isTr ? "Günlük 4 adede kadar rutin" : "Up to 4 daily routines",
    basicF2: isTr ? "Manuel sabit saat blokları" : "Manual fixed time blocks",
    basicF3: isTr ? "Temel AI zamanlama önerisi" : "Basic AI scheduling",
    basicF4: isTr ? "Çoklu dil desteği (TR/EN)" : "Multi-language support (TR/EN)",

    proTitle: "PRO",
    proDesc: isTr ? "Derin odak ve yüksek verimlilik isteyenler için." : "For deep focus and peak productivity.",
    billedAnnualPro: isTr ? "Yıllık faturalandırılır ($48/yıl)" : "Billed annually ($48/year)",
    proBtn: isTr ? "7 Gün Ücretsiz Dene" : "Start 7-Day Free Trial",
    proHeader: isTr ? "Basic paketteki her şey, ayrıca:" : "Everything in Basic, plus:",
    proF1: isTr ? "Günlük 10 adede kadar otomatik etkinlik" : "Up to 10 auto-scheduled events",
    proF2: isTr ? "Otomatik DND & Odak Modu Eşitleme" : "Auto DND & Focus Mode Sync",
    proF3: isTr ? "Günlük AI Sesli Sabah Özeti" : "Daily AI Voice Morning Briefing",
    proF4: isTr ? "Tükenmişlik Erken Uyarı Sistemi (HRV)" : "Burnout Early Warning System (HRV)",
    proF5: isTr ? "Sınırsız Pro AI Danışmanı" : "Unlimited Pro AI Advisor",
    proF6: isTr ? "Çoklu cihaz eşitleme (2+ cihaz)" : "Multi-device sync (2+ devices)",

    plusTitle: "PLUS",
    plusDesc: isTr ? "Maksimum performans ve canlı grup odağı." : "Maximum performance and live group focus.",
    billedAnnualPlus: isTr ? "Yıllık faturalandırılır ($76.8/yıl)" : "Billed annually ($76.8/year)",
    plusBtn: isTr ? "Plus Üyeliği Al" : "Get Plus Membership",
    plusHeader: isTr ? "Pro paketteki her şey, ayrıca:" : "Everything in Pro, plus:",
    plusF1: isTr ? "Günlük 25 etkinliğe kadar / güç görevleri" : "Up to 25 events / power tasks",
    plusF2: isTr ? "Bio-Sync Partner Eşleşmesi" : "Bio-Sync Partner Matching",
    plusF3: isTr ? "Social Party (10 Kişilik) Odak Odaları" : "Social Party (10-Person) Focus Rooms",
    plusF4: isTr ? "Öncelikli Sesli AI Danışmanı" : "Priority Voice AI Consultant",
    plusF5: isTr ? "Dışa aktarılabilir HRV & Sağlık PDF Raporları" : "Exportable HRV & Health PDF Reports",
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-cyan-500/30">
      {/* Navbar */}
      <header className="border-b border-slate-800/80 bg-slate-950/80 backdrop-blur-md sticky top-0 z-30">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link
            href={`/${locale}`}
            className="text-xl font-black tracking-tight bg-gradient-to-r from-cyan-400 via-blue-500 to-indigo-500 bg-clip-text text-transparent"
          >
            OmniSync
          </Link>

          <div className="flex items-center gap-3">
            <Link
              href={`/${isTr ? "en" : "tr"}/pricing`}
              className="px-2.5 py-1 bg-slate-900 hover:bg-slate-800 border border-slate-800 text-[11px] font-bold text-cyan-400 rounded-lg transition"
            >
              {isTr ? "EN" : "TR"}
            </Link>
            <Link
              href={userId ? `/${locale}/dashboard` : `/${locale}`}
              className="px-4 py-2 bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-200 text-xs font-semibold rounded-xl transition"
            >
              {userId ? t.backHome : t.loginBtn}
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-6 py-16">
        <div className="text-center max-w-2xl mx-auto space-y-4">
          <span className="inline-block px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-[11px] font-bold tracking-widest uppercase">
            {t.badge}
          </span>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white">
            {t.title}
          </h1>
          <p className="text-sm sm:text-base text-slate-400">{t.subtitle}</p>

          {/* Toggle Monthly / Annual */}
          <div className="pt-4 flex items-center justify-center">
            <div className="inline-flex items-center gap-3 bg-slate-900/90 p-2 border border-slate-800 rounded-2xl shadow-lg">
              <span
                className={`text-xs font-bold pl-2 ${
                  !isAnnual ? "text-cyan-400" : "text-slate-400"
                }`}
              >
                {t.monthly}
              </span>
              <button
                type="button"
                onClick={() => setIsAnnual(!isAnnual)}
                className={`w-12 h-6 rounded-full transition-colors relative p-1 cursor-pointer ${
                  isAnnual ? "bg-emerald-500" : "bg-slate-700"
                }`}
              >
                <div
                  className={`w-4 h-4 rounded-full bg-white transition-transform ${
                    isAnnual ? "translate-x-6" : "translate-x-0"
                  }`}
                />
              </button>
              <span
                className={`text-xs font-bold pr-2 flex items-center gap-1.5 ${
                  isAnnual ? "text-emerald-400" : "text-slate-400"
                }`}
              >
                {t.annual}
                <span className="text-[10px] bg-emerald-500/20 text-emerald-400 px-2 py-0.5 rounded-full border border-emerald-500/30">
                  {t.save20}
                </span>
              </span>
            </div>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-14 items-stretch">
          {/* BASIC */}
          <div className="p-7 rounded-2xl border border-slate-800 bg-slate-900/60 flex flex-col justify-between shadow-xl">
            <div>
              <h2 className="text-sm font-black text-slate-300 tracking-wider">
                {t.basicTitle}
              </h2>
              <p className="text-xs text-slate-400 mt-1">{t.basicDesc}</p>
              <div className="my-5">
                <span className="text-4xl font-black text-white">$0</span>
                <span className="text-xs text-slate-400 font-medium">
                  {" "}
                  {t.perMonth}
                </span>
              </div>
              <ul className="text-xs text-slate-300 space-y-3 pt-4 border-t border-slate-800/80">
                <li className="flex items-start gap-2">
                  <span className="text-slate-400">✓</span> {t.basicF1}
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-slate-400">✓</span> {t.basicF2}
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-slate-400">✓</span> {t.basicF3}
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-slate-400">✓</span> {t.basicF4}
                </li>
              </ul>
            </div>
            <button
              type="button"
              onClick={() => handleSelectPlan("free")}
              disabled={loadingPlan === "free"}
              className="mt-8 w-full py-3 bg-slate-800 hover:bg-slate-700 text-white font-bold rounded-xl text-xs transition cursor-pointer disabled:opacity-50"
            >
              {userId && (userPlan === "free" || userPlan === "basic")
                ? t.active
                : t.basicBtn}
            </button>
          </div>

          {/* PRO */}
          <div className="p-7 rounded-2xl border-2 border-cyan-500/70 bg-slate-900/90 relative flex flex-col justify-between shadow-2xl shadow-cyan-500/10 md:-translate-y-2">
            <span className="absolute -top-3.5 right-6 bg-cyan-400 text-slate-950 font-black text-[10px] px-3 py-1 rounded-full uppercase tracking-wider shadow-md">
              {t.mostPopular}
            </span>
            <div>
              <h2 className="text-sm font-black text-cyan-400 tracking-wider">
                {t.proTitle}
              </h2>
              <p className="text-xs text-slate-400 mt-1">{t.proDesc}</p>
              <div className="my-5">
                <span className="text-4xl font-black text-white">
                  {isAnnual ? "$4" : "$5"}
                </span>
                <span className="text-xs text-slate-400 font-medium">
                  {" "}
                  {t.perMonth}
                </span>
                {isAnnual && (
                  <span className="block text-[11px] text-emerald-400 font-bold mt-1">
                    {t.billedAnnualPro}
                  </span>
                )}
              </div>
              <div className="text-xs font-bold text-slate-200 pt-4 border-t border-slate-800/80 mb-3">
                → {t.proHeader}
              </div>
              <ul className="text-xs text-slate-300 space-y-3">
                <li className="flex items-start gap-2">
                  <span className="text-cyan-400">✓</span> {t.proF1}
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-cyan-400">✓</span> {t.proF2}
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-cyan-400">✓</span> {t.proF3}
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-cyan-400">✓</span> {t.proF4}
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-cyan-400">✓</span> {t.proF5}
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-cyan-400">✓</span> {t.proF6}
                </li>
              </ul>
            </div>
            <button
              type="button"
              onClick={() => handleSelectPlan("pro")}
              disabled={userPlan === "pro" || loadingPlan === "pro"}
              className="mt-8 w-full py-3.5 bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-cyan-300 hover:to-blue-400 text-slate-950 font-extrabold rounded-xl text-xs transition shadow-lg shadow-cyan-500/25 cursor-pointer disabled:opacity-50"
            >
              {userPlan === "pro" ? t.active : t.proBtn}
            </button>
          </div>

          {/* PLUS */}
          <div className="p-7 rounded-2xl border border-purple-500/40 bg-slate-900/60 flex flex-col justify-between shadow-xl">
            <div>
              <h2 className="text-sm font-black text-purple-400 tracking-wider">
                {t.plusTitle}
              </h2>
              <p className="text-xs text-slate-400 mt-1">{t.plusDesc}</p>
              <div className="my-5">
                <span className="text-4xl font-black text-white">
                  {isAnnual ? "$6.4" : "$8"}
                </span>
                <span className="text-xs text-slate-400 font-medium">
                  {" "}
                  {t.perMonth}
                </span>
                {isAnnual && (
                  <span className="block text-[11px] text-emerald-400 font-bold mt-1">
                    {t.billedAnnualPlus}
                  </span>
                )}
              </div>
              <div className="text-xs font-bold text-slate-200 pt-4 border-t border-slate-800/80 mb-3">
                → {t.plusHeader}
              </div>
              <ul className="text-xs text-slate-300 space-y-3">
                <li className="flex items-start gap-2">
                  <span className="text-purple-400">✓</span> {t.plusF1}
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-400">✓</span> {t.plusF2}
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-400">✓</span> {t.plusF3}
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-400">✓</span> {t.plusF4}
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-400">✓</span> {t.plusF5}
                </li>
              </ul>
            </div>
            <button
              type="button"
              onClick={() => handleSelectPlan("plus")}
              disabled={userPlan === "plus" || loadingPlan === "plus"}
              className="mt-8 w-full py-3 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-extrabold rounded-xl text-xs transition shadow-lg shadow-purple-500/20 cursor-pointer disabled:opacity-50"
            >
              {userPlan === "plus" ? t.active : t.plusBtn}
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
