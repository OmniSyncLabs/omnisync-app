"use client";

import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import { supabase } from "@/lib/supabase";
import Link from "next/link";

const SLIDES = [
  {
    icon: "🧠",
    badge: "AI Ritim Motoru",
    title: "Gününe Değil, Zihinsel Enerjine Göre Planla",
    desc: "OmniSync, gün içindeki odak zirvelerini ve enerji düşüşlerini analiz eder. Ağır görevleri en verimli saatlerine otomatik yerleştirir.",
    accent: "border-cyan-500/30 text-cyan-300",
    image:
      "https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=1600&q=85",
  },
  {
    icon: "🌙",
    badge: "Sirkadiyen Denge",
    title: "Uyku & Kafein Ritmini Koru",
    desc: "Hedef uyku sürene göre kafein kesme limitini otomatik hesaplar, tükenmişliği (burnout) daha başlamadan önler.",
    accent: "border-indigo-500/30 text-indigo-300",
    image:
      "https://images.unsplash.com/photo-1507652313519-d4e9174996dd?auto=format&fit=crop&w=1600&q=85",
  },
  {
    icon: "⌚",
    badge: "Biyometri & Odak",
    title: "Gerçek Verilerle Performansını İzle",
    desc: "Günlük tamamlama oranları, AI odak puanları ve giyilebilir cihaz uyumuyla kendini her gün daha yakından tanı.",
    accent: "border-emerald-500/30 text-emerald-300",
    image:
      "https://images.unsplash.com/photo-1510017803434-a899398421b3?auto=format&fit=crop&w=1600&q=85",
  },
  {
    icon: "👥",
    badge: "Social Party",
    title: "Arkadaşlarınla Aynı Anda Odaklan",
    desc: "10 kişilik canlı odak odalarında arkadaşlarının anlık durumunu gör, birlikte disiplin kazan ve hedeflerini tuttur.",
    accent: "border-amber-500/30 text-amber-300",
    image:
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1600&q=85",
  },
];

export default function LoginPage() {
  const router = useRouter();
  const params = useParams();
  const locale = params?.locale || "tr";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  // Tanıtım Slayt Modalı
  const [showShowcase, setShowShowcase] = useState(false);
  const [slideIndex, setSlideIndex] = useState(0);

  useEffect(() => {
    if (!showShowcase) return;
    const timer = setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % SLIDES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [showShowcase]);

  // Google ile Giriş Fonksiyonu
  const handleGoogleLogin = async () => {
    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider: "google",
        options: {
          redirectTo: `${window.location.origin}/${locale}/dashboard`,
        },
      });
      if (error) {
        setErrorMsg(error.message);
      }
    } catch (err: any) {
      setErrorMsg("Google ile giriş yapılırken bir hata oluştu.");
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg("");

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error || !data?.user) {
      setErrorMsg("E-posta adresi veya şifre hatalı!");
      setLoading(false);
      return;
    }

    if (typeof window !== "undefined") {
      localStorage.setItem("omni_user_email", data.user.email || email);
    }

    setLoading(false);
    if (data.user.user_metadata?.onboarding_completed === false) {
      router.push(`/${locale}/onboarding`);
    } else {
      router.push(`/${locale}/dashboard`);
    }
  };

  const currentSlide = SLIDES[slideIndex];

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-950 text-white p-4 relative overflow-hidden">
      {/* Hafif arka plan ambiyansı */}
      <div className="pointer-events-none absolute -top-24 -left-24 w-72 h-72 bg-cyan-500/10 rounded-full blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -right-24 w-72 h-72 bg-blue-600/10 rounded-full blur-3xl" />

      <div className="w-full max-w-md bg-slate-900/80 backdrop-blur border border-slate-800 rounded-2xl p-8 shadow-2xl relative z-10">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            OmniSync
          </h1>
          <p className="text-slate-400 text-sm mt-2">
            Hesabınıza giriş yapın
          </p>
        </div>

        {errorMsg && (
          <div className="mb-4 p-3 bg-red-500/10 border border-red-500/30 rounded-lg text-red-400 text-sm font-medium border-l-4 border-l-red-500">
            {errorMsg}
          </div>
        )}

        {/* GOOGLE İLE GİRİŞ BUTONU */}
        <button
          type="button"
          onClick={handleGoogleLogin}
          className="w-full flex items-center justify-center gap-3 py-3 px-4 rounded-xl border border-slate-700 bg-slate-950 hover:bg-slate-800 text-slate-200 font-medium text-sm transition-all shadow-sm mb-6 cursor-pointer"
        >
          <svg className="w-5 h-5" viewBox="0 0 24 24">
            <path
              fill="#4285F4"
              d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
            />
            <path
              fill="#34A853"
              d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
            />
            <path
              fill="#FBBC05"
              d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
            />
            <path
              fill="#EA4335"
              d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
            />
          </svg>
          Google ile Devam Et
        </button>

        <div className="flex items-center my-4">
          <div className="flex-grow border-t border-slate-800"></div>
          <span className="px-3 text-xs text-slate-500 uppercase">veya e-posta ile</span>
          <div className="flex-grow border-t border-slate-800"></div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">
              E-Posta Adresi
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="ahmet@example.com"
              className="w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-xl focus:outline-none focus:border-cyan-500 text-slate-100 text-sm transition"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">
              Şifre
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-xl focus:outline-none focus:border-cyan-500 text-slate-100 text-sm transition"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-semibold rounded-xl shadow-lg shadow-cyan-500/25 transition disabled:opacity-50 mt-2 cursor-pointer"
          >
            {loading ? "Doğrulanıyor..." : "Giriş Yap"}
          </button>
        </form>

        <div className="mt-6 text-center text-xs text-slate-400 space-y-3">
          <div>
            Hesabınız yok mu?{" "}
            <Link href={`/${locale}/signup`} className="text-cyan-400 hover:underline font-medium">
              Kayıt Ol
            </Link>
          </div>
          <div className="pt-3 border-t border-slate-800/80">
            <button
              type="button"
              onClick={() => {
                setSlideIndex(0);
                setShowShowcase(true);
              }}
              className="w-full py-2.5 px-4 rounded-xl bg-slate-950/70 hover:bg-slate-800/80 border border-slate-800 hover:border-cyan-500/40 text-cyan-300 hover:text-cyan-200 transition font-semibold text-xs flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>✨</span>
              <span>OmniSync Nasıl Çalışır? (Keşfet)</span>
            </button>
          </div>
        </div>
      </div>

      {/* TANITIM SLAYT GÖSTERİSİ MODALI (TAM EKRAN PÜRÜZSÜZ ARKA PLAN) */}
      {showShowcase && (
        <div
          onClick={() => setShowShowcase(false)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950 overflow-hidden"
        >
          {/* TAM EKRAN CROSS-FADE ARKA PLAN GÖRSELLERİ */}
          {SLIDES.map((slide, i) => (
            <img
              key={slide.badge}
              src={slide.image}
              alt={slide.title}
              className={`absolute inset-0 w-full h-full object-cover transition-all duration-1000 ease-in-out ${
                i === slideIndex
                  ? "opacity-45 scale-105"
                  : "opacity-0 scale-100 pointer-events-none"
              }`}
            />
          ))}

          {/* Gözü yormayan sinematik koyu katman */}
          <div className="absolute inset-0 bg-gradient-to-b from-slate-950/60 via-slate-950/55 to-slate-950/85 backdrop-blur-[2px]" />

          {/* ÖN PLAN BUZLU CAM KART */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md bg-slate-950/60 backdrop-blur-xl border border-white/15 rounded-3xl p-7 shadow-2xl relative z-10 space-y-6"
          >
            <button
              type="button"
              onClick={() => setShowShowcase(false)}
              className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-slate-200 hover:text-white flex items-center justify-center cursor-pointer transition"
            >
              ✕
            </button>

            <div className="text-center space-y-4 pt-2 min-h-[210px] flex flex-col justify-center">
              <div className="w-16 h-16 mx-auto rounded-2xl bg-slate-900/70 border border-white/15 flex items-center justify-center text-3xl shadow-xl">
                {currentSlide.icon}
              </div>
              <div>
                <span
                  className={`inline-block px-3.5 py-1 rounded-full bg-slate-900/70 border text-[10px] font-bold uppercase tracking-widest ${currentSlide.accent}`}
                >
                  {currentSlide.badge}
                </span>
              </div>
              <h2 className="text-2xl font-black text-white leading-snug tracking-tight">
                {currentSlide.title}
              </h2>
              <p className="text-sm text-slate-200/90 leading-relaxed">
                {currentSlide.desc}
              </p>
            </div>

            {/* Slayt Kontrolleri */}
            <div className="flex items-center justify-between pt-2">
              <button
                type="button"
                onClick={() => setSlideIndex((prev) => (prev - 1 + SLIDES.length) % SLIDES.length)}
                className="px-3.5 py-1.5 rounded-xl bg-white/5 hover:bg-white/15 border border-white/10 text-xs font-semibold text-slate-200 hover:text-white transition cursor-pointer"
              >
                ← Geri
              </button>

              <div className="flex items-center gap-2">
                {SLIDES.map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setSlideIndex(i)}
                    className={`h-1.5 rounded-full transition-all duration-500 cursor-pointer ${
                      i === slideIndex ? "w-7 bg-cyan-400" : "w-1.5 bg-white/25 hover:bg-white/50"
                    }`}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={() => setSlideIndex((prev) => (prev + 1) % SLIDES.length)}
                className="px-3.5 py-1.5 rounded-xl bg-white/5 hover:bg-white/15 border border-white/10 text-xs font-semibold text-slate-200 hover:text-white transition cursor-pointer"
              >
                İleri →
              </button>
            </div>

            <div className="flex gap-3 pt-1">
              <Link
                href={`/${locale}/signup`}
                className="flex-1 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-bold rounded-xl text-xs text-center shadow-lg shadow-cyan-500/25 transition"
              >
                Hemen Başla →
              </Link>
              <button
                type="button"
                onClick={() => setShowShowcase(false)}
                className="px-4 py-3 bg-white/5 hover:bg-white/10 border border-white/10 text-slate-200 font-semibold rounded-xl text-xs transition cursor-pointer"
              >
                Girişe Dön
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
