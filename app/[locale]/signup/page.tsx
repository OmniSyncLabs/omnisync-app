"use client";

import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import { supabase } from "@/lib/supabase";
import Link from "next/link";

const ALLOWED_DOMAINS = [
  "gmail.com",
  "outlook.com",
  "hotmail.com",
  "yahoo.com",
  "icloud.com",
  "proton.me",
  "protonmail.com",
  "live.com",
  "yandex.com",
  "gmx.com",
  "yopmail.com",
];

export default function SignupPage() {
  const router = useRouter();
  const params = useParams();
  const locale = (params?.locale as string) || "tr";

  const [step, setStep] = useState(1);
  const [goal, setGoal] = useState("");
  const [timeCommitment, setTimeCommitment] = useState("");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const [verificationSent, setVerificationSent] = useState(false);
  const [resending, setResending] = useState(false);
  const [resendSuccess, setResendSuccess] = useState("");

  const validateTrustedEmail = (emailStr: string): { isValid: boolean; error?: string } => {
    const cleanEmail = emailStr.trim().toLowerCase();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(cleanEmail)) {
      return { isValid: false, error: "Lütfen geçerli bir e-posta adresi giriniz." };
    }

    const domain = cleanEmail.split("@")[1];
    if (!domain.endsWith(".com") && !domain.endsWith(".net") && !domain.endsWith(".org")) {
      return { isValid: false, error: "Güvenlik nedeniyle sadece geçerli bir .com e-posta adresi kullanabilirsiniz." };
    }

    const isTrusted = ALLOWED_DOMAINS.includes(domain);
    if (!isTrusted) {
      return {
        isValid: false,
        error: "Yalnızca Gmail, Outlook, Hotmail, Yahoo veya iCloud gibi güvenilir e-posta sağlayıcılarıyla kayıt olunabilir.",
      };
    }

    return { isValid: true };
  };

  const handleGoogleLogin = async () => {
    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider: "google",
        options: {
          redirectTo: `${window.location.origin}/${locale}/signup?auth=google_success`,
          queryParams: {
            prompt: "select_account",
            access_type: "offline",
          },
        },
      });
      if (error) console.error(error.message);
    } catch (err: any) {
      console.error(err);
    }
  };

  useEffect(() => {
    const checkUserAndRedirect = async () => {
      const params = new URLSearchParams(window.location.search);

      if (params.get("auth") === "google_success") {
        const { data: { user } } = await supabase.auth.getUser();

        if (user) {
          const createdAt = new Date(user.created_at).getTime();
          const now = new Date().getTime();
          const isNewUser = now - createdAt < 2 * 60 * 1000;

          if (isNewUser || !user.user_metadata?.onboarding_completed) {
            router.replace(`/${locale}/onboarding`);
          } else {
            window.location.href = `/${locale}/dashboard`;
          }
        }
      }
    };

    checkUserAndRedirect();
  }, [locale, router]);

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg("");
    setResendSuccess("");

    const emailCheck = validateTrustedEmail(email);
    if (!emailCheck.isValid) {
      setErrorMsg(emailCheck.error || "Geçersiz e-posta adresi.");
      setLoading(false);
      return;
    }

    try {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          emailRedirectTo: `${window.location.origin}/${locale}/onboarding`,
          data: {
            full_name: fullName,
            onboarding_goal: goal,
            onboarding_time: timeCommitment,
            plan: "free",
            onboarding_completed: false,
          },
        },
      });

      if (error) {
        if (error.message.includes("User already registered")) {
          setErrorMsg("Bu e-posta adresi zaten kayıtlı!");
        } else {
          setErrorMsg(error.message);
        }
        setLoading(false);
        return;
      }

      if (data?.user) {
        if (typeof window !== "undefined") {
          localStorage.setItem("omni_user_name", fullName);
          localStorage.setItem("omni_user_email", email);
          localStorage.setItem("omni_user_plan", "free");
        }

        // E-posta doğrulama açıksa Supabase session döndürmez -> Doğrulama ekranını göster
        if (!data.session) {
          setVerificationSent(true);
          setLoading(false);
          return;
        }

        setLoading(false);
        router.push(`/${locale}/onboarding`);
      }
    } catch (err: any) {
      setErrorMsg("Ağ hatası oluştu. Lütfen bağlantınızı kontrol edin.");
      setLoading(false);
    }
  };

  const handleResendVerification = async () => {
    setResending(true);
    setErrorMsg("");
    setResendSuccess("");

    try {
      const { error } = await supabase.auth.resend({
        type: "signup",
        email: email.trim(),
        options: {
          emailRedirectTo: `${window.location.origin}/${locale}/onboarding`,
        },
      });

      if (error) {
        setErrorMsg(error.message);
      } else {
        setResendSuccess("Doğrulama bağlantısı tekrar gönderildi! Gelen kutunu ve spam klasörünü kontrol et.");
      }
    } catch (err: any) {
      setErrorMsg("E-posta tekrar gönderilirken bir hata oluştu.");
    } finally {
      setResending(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-950 text-white p-4 relative overflow-hidden">
      <div className="w-full max-w-lg bg-slate-900/90 backdrop-blur border border-slate-800 rounded-2xl p-8 shadow-2xl z-10">
        
        {/* LOGO VE İLERLEME ÇUBUĞU */}
        <div className="text-center mb-6">
          <h1 className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            OmniSync
          </h1>
          {!verificationSent && (
            <div className="flex justify-center gap-2 mt-3">
              {[1, 2, 3].map((s) => (
                <div
                  key={s}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    s === step ? "w-8 bg-cyan-400" : s < step ? "w-4 bg-cyan-600" : "w-4 bg-slate-800"
                  }`}
                />
              ))}
            </div>
          )}
        </div>

        {/* HATA MESAJI */}
        {errorMsg && (
          <div className="mb-4 p-3 bg-red-500/10 border border-red-500/30 rounded-lg text-red-400 text-sm font-medium border-l-4 border-l-red-500">
            {errorMsg}
          </div>
        )}

        {/* BAŞARI MESAJI (TEKRAR GÖNDERME) */}
        {resendSuccess && (
          <div className="mb-4 p-3 bg-emerald-500/10 border border-emerald-500/30 rounded-lg text-emerald-400 text-sm font-medium border-l-4 border-l-emerald-500">
            {resendSuccess}
          </div>
        )}

        {/* E-POSTA DOĞRULAMA EKRANI */}
        {verificationSent ? (
          <div className="space-y-5 text-center py-2">
            <div className="w-16 h-16 mx-auto rounded-full bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-3xl shadow-lg shadow-cyan-500/10">
              📩
            </div>
            <div className="space-y-2">
              <h2 className="text-xl font-bold text-white">
                E-postanı Doğrula
              </h2>
              <p className="text-sm text-slate-300 leading-relaxed">
                <span className="text-cyan-400 font-semibold">{email}</span> adresine bir doğrulama bağlantısı gönderdik.
              </p>
              <p className="text-xs text-slate-400 leading-relaxed">
                Hesabını aktif edip devam etmek için lütfen gelen kutundaki linke tıkla. Maili göremiyorsan <b>Spam / Gereksiz</b> klasörünü kontrol et.
              </p>
            </div>

            <div className="space-y-3 pt-2">
              <button
                type="button"
                onClick={handleResendVerification}
                disabled={resending}
                className="w-full py-3 bg-slate-950 hover:bg-slate-800 border border-slate-700 text-cyan-400 font-semibold rounded-xl text-sm transition disabled:opacity-50 cursor-pointer"
              >
                {resending ? "Tekrar Gönderiliyor..." : "Doğrulama E-postasını Tekrar Gönder"}
              </button>

              <Link
                href={`/${locale}`}
                className="block w-full py-3 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-semibold rounded-xl text-sm shadow-lg shadow-cyan-500/20 transition"
              >
                Giriş Ekranına Dön
              </Link>
            </div>
          </div>
        ) : (
          <>
            {/* ADIM 1: HEDEF SEÇİMİ */}
            {step === 1 && (
              <div className="space-y-4">
                <h2 className="text-xl font-semibold text-center text-slate-100 mb-2">
                  OmniSync ile ana hedefin nedir?
                </h2>
                <p className="text-xs text-slate-400 text-center mb-6">
                  Sana özel bir deneyim hazırlayabilmemiz için birini seç.
                </p>
                {[
                  "Günlük disiplin ve düzen kazanmak",
                  "Odaklanmayı artırmak ve ertelemeyi bırakmak",
                  "Spor ve kişisel hedeflerimi takip etmek",
                  "Zamanı daha verimli yönetmek",
                ].map((option) => (
                  <button
                    key={option}
                    onClick={() => {
                      setGoal(option);
                      setStep(2);
                    }}
                    className="w-full p-4 bg-slate-950 border border-slate-800 hover:border-cyan-500 rounded-xl text-left text-sm font-medium transition flex items-center justify-between group cursor-pointer"
                  >
                    <span>{option}</span>
                    <span className="text-cyan-400 group-hover:translate-x-1 transition-transform">→</span>
                  </button>
                ))}
              </div>
            )}

            {/* ADIM 2: ZAMAN AYIRMA */}
            {step === 2 && (
              <div className="space-y-4">
                <h2 className="text-xl font-semibold text-center text-slate-100 mb-2">
                  Günde bu hedefe ne kadar zaman ayırabilirsin?
                </h2>
                <p className="text-xs text-slate-400 text-center mb-6">
                  Ritmini adım adım inşa edeceğiz.
                </p>
                {[
                  "Günde 10-15 Dakika (Hızlı ve etkili)",
                  "Günde 30 Dakika (Dengeli odaklanma)",
                  "Günde 1 Saat+ (Yoğun ve kararlı çalışma)",
                ].map((option) => (
                  <button
                    key={option}
                    onClick={() => {
                      setTimeCommitment(option);
                      setStep(3);
                    }}
                    className="w-full p-4 bg-slate-950 border border-slate-800 hover:border-cyan-500 rounded-xl text-left text-sm font-medium transition flex items-center justify-between group cursor-pointer"
                  >
                    <span>{option}</span>
                    <span className="text-cyan-400 group-hover:translate-x-1 transition-transform">→</span>
                  </button>
                ))}
                <button
                  onClick={() => setStep(1)}
                  className="text-xs text-slate-500 hover:text-slate-300 w-full text-center mt-4 cursor-pointer"
                >
                  ← Önceki Soruya Dön
                </button>
              </div>
            )}

            {/* ADIM 3: KAYIT FORMU */}
            {step === 3 && (
              <div className="space-y-4">
                <h2 className="text-xl font-semibold text-center text-slate-100 mb-2">
                  Harika! Hesabını oluşturalım
                </h2>

                <button
                  type="button"
                  onClick={handleGoogleLogin}
                  className="w-full flex items-center justify-center gap-3 py-3 px-4 rounded-xl border border-slate-700 bg-slate-950 hover:bg-slate-800 text-slate-200 font-medium text-sm transition-all shadow-sm cursor-pointer"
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

                <form onSubmit={handleSignup} className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">
                      Ad Soyad
                    </label>
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Adınız Soyadınız"
                      className="w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-xl focus:outline-none focus:border-cyan-500 text-slate-100 text-sm transition"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">
                      E-Posta Adresi
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="ornek@gmail.com"
                      className="w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-xl focus:outline-none focus:border-cyan-500 text-slate-100 text-sm transition"
                    />
                    <span className="text-[10px] text-slate-500 mt-1 block">
                      Sadece Gmail, Outlook, Yahoo veya iCloud gibi güvenilir .com e-postaları kabul edilir.
                    </span>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">
                      Şifre
                    </label>
                    <input
                      type="password"
                      required
                      minLength={8}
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
                    {loading ? "Hesabınız Oluşturuluyor..." : "Kayıt Ol ve Ritim Testine Başla →"}
                  </button>
                </form>
              </div>
            )}

            <div className="mt-6 text-center text-xs text-slate-400">
              Zaten hesabınız var mı?{" "}
              <Link href={`/${locale}`} className="text-cyan-400 hover:underline font-medium">
                Giriş Yap
              </Link>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
