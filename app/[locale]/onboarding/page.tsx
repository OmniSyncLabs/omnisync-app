"use client";

import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import { supabase } from "@/lib/supabase";

export default function OnboardingPage() {
  const router = useRouter();
  const params = useParams();
  const locale = (params?.locale as string) || "tr";
  const isTr = locale === "tr";

  const [step, setStep] = useState<number>(1);
  const [points, setPoints] = useState<number>(0);

  // Kullanıcı yanıtları
  const [goal, setGoal] = useState<string>("");
  const [energyCrash, setEnergyCrash] = useState<boolean | null>(null);
  const [lateCaffeine, setLateCaffeine] = useState<boolean | null>(null);
  const [sleepCutoff, setSleepCutoff] = useState<string>("23:00");
  const [chronotype, setChronotype] = useState<string>("balanced");

  // Sirkadiyen & Rutin Tercihleri (Dashboard Settings ile birebir uyumlu)
  const [sleepTarget, setSleepTarget] = useState<string>("8.0 Hours");
  const [caffeineBuffer, setCaffeineBuffer] = useState<string>("8.0 Hours before sleep");
  const [timezone, setTimezone] = useState<string>("Europe/Istanbul");

  // AI Analiz animasyon durumu
  const [analysisProgress, setAnalysisProgress] = useState<number>(0);
  const [analysisPhase, setAnalysisPhase] = useState<number>(0);

  // Paywall geri sayım sayacı (10:00)
  const [timeLeft, setTimeLeft] = useState<number>(600);
  const [saving, setSaving] = useState<boolean>(false);

  const totalSteps = 10;

  // 8. adım (AI Analiz) ilerleme simülasyonu
  useEffect(() => {
    if (step !== 8) return;
    setAnalysisProgress(0);
    setAnalysisPhase(1);

    const timer = setInterval(() => {
      setAnalysisProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          return 100;
        }
        const next = prev + 2;
        if (next >= 35 && next < 70) setAnalysisPhase(2);
        if (next >= 70) setAnalysisPhase(3);
        return next;
      });
    }, 80);

    return () => clearInterval(timer);
  }, [step]);

  // 10. adım (Paywall) geri sayım
  useEffect(() => {
    if (step !== 10) return;
    const countdown = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(countdown);
  }, [step]);

  const formatTimer = (sec: number) => {
    const m = Math.floor(sec / 60).toString().padStart(2, "0");
    const s = (sec % 60).toString().padStart(2, "0");
    return `${m}:${s}`;
  };

  // Teşhis skoru hesaplama
  const rhythmScore = 62 - (energyCrash ? 14 : 0) - (lateCaffeine ? 14 : 0);

  const saveMetadataAndContinue = async (redirectUrl?: string) => {
    setSaving(true);
    try {
      const { data: { user } } = await supabase.auth.getUser();

      const existingSettings =
        typeof window !== "undefined"
          ? JSON.parse(localStorage.getItem("omni_user_settings") || "{}")
          : {};

      const mergedSettings = {
        ...existingSettings,
        sleepTarget,
        caffeineBuffer,
        timezone,
      };

      const metadata = {
        onboarding_goal: goal || (isTr ? "Derin Odak ve Ritim" : "Deep Focus & Rhythm"),
        sleep_cutoff: sleepCutoff,
        chronotype,
        settings: mergedSettings,
        onboarding_completed: true,
      };

      if (user) {
        await supabase.auth.updateUser({ data: metadata });
      }
      if (typeof window !== "undefined") {
        localStorage.setItem("omni_onboarding_goal", metadata.onboarding_goal);
        localStorage.setItem("omni_sleep_cutoff", sleepCutoff);
        localStorage.setItem("omni_chronotype", chronotype);
        localStorage.setItem("omni_user_settings", JSON.stringify(mergedSettings));
      }

      if (redirectUrl) {
        window.location.href = redirectUrl;
      } else {
        router.push(`/${locale}/dashboard`);
      }
    } catch (err) {
      console.error("Onboarding kayıt hatası:", err);
      router.push(`/${locale}/dashboard`);
    } finally {
      setSaving(false);
    }
  };

  const handleSelectPlan = async (plan: "pro" | "plus") => {
    const { data: { user } } = await supabase.auth.getUser();
    let checkoutUrl =
      plan === "plus"
        ? "https://omnisync-app.lemonsqueezy.com/checkout/buy/7b45f0a0-e3ca-4226-a670-edd5bd97005b"
        : "https://omnisync-app.lemonsqueezy.com/checkout/buy/0e12cb09-c14a-4cdd-aa67-c9bd6f6f6917";

    if (user?.email) {
      checkoutUrl += `?checkout[email]=${encodeURIComponent(user.email.trim())}&checkout[custom][user_id]=${user.id}`;
    }
    await saveMetadataAndContinue(checkoutUrl);
  };

  const progressPercent = Math.round((step / totalSteps) * 100);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col justify-between p-5 font-sans">
      {/* Üst İlerleme Çubuğu & Puan */}
      <div className="w-full max-w-md mx-auto pt-2 space-y-3">
        <div className="flex items-center justify-between text-xs">
          {step > 1 ? (
            <button
              onClick={() => setStep((s) => Math.max(1, s - 1))}
              className="text-slate-400 hover:text-white font-semibold cursor-pointer"
            >
              ← {isTr ? "Geri" : "Back"}
            </button>
          ) : (
            <span className="font-black bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              OmniSync
            </span>
          )}
          <div className="flex items-center gap-2">
            {points > 0 && (
              <span className="px-2.5 py-0.5 bg-amber-500/10 border border-amber-500/30 text-amber-400 rounded-full text-[11px] font-bold">
                ⚡ +{points} {isTr ? "Ritim Puanı" : "Rhythm Pts"}
              </span>
            )}
            <span className="text-slate-500 font-mono text-[11px]">
              {step}/{totalSteps}
            </span>
          </div>
        </div>
        <div className="w-full h-1.5 bg-slate-900 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {/* Ana İçerik Alanı */}
      <div className="w-full max-w-md mx-auto my-8 flex-1 flex flex-col justify-center">
        {/* ADIM 1: Kanca & Ana Hedef */}
        {step === 1 && (
          <div className="space-y-6">
            <div>
              <span className="text-[11px] font-bold text-cyan-400 uppercase tracking-widest">
                {isTr ? "Kişisel Ritim Testi" : "Personal Rhythm Quiz"}
              </span>
              <h1 className="text-2xl font-black text-white mt-2 leading-tight">
                {isTr
                  ? "OmniSync'te en büyük hedefin nedir?"
                  : "What is your main goal with OmniSync?"}
              </h1>
              <p className="text-xs text-slate-400 mt-2">
                {isTr
                  ? "Gemini AI günlük programını doğrudan bu hedefe göre optimize edecek."
                  : "Gemini AI will optimize your daily schedule around this goal."}
              </p>
            </div>
            <div className="space-y-3">
              {[
                {
                  id: "deep_work",
                  icon: "🎯",
                  label: isTr ? "Derin Odak (Deep Work) & Sınav Başarısı" : "Deep Work & Peak Focus",
                },
                {
                  id: "burnout",
                  icon: "🔋",
                  label: isTr ? "Tükenmişliği (Burnout) ve Yorgunluğu Önlemek" : "Prevent Burnout & Fatigue",
                },
                {
                  id: "routine",
                  icon: "⚡",
                  label: isTr ? "Sürdürülebilir ve Disiplinli Günlük Rutin" : "Build a Disciplined Routine",
                },
              ].map((opt) => (
                <button
                  key={opt.id}
                  onClick={() => {
                    setGoal(opt.label);
                    if (points === 0) setPoints(10);
                    setStep(2);
                  }}
                  className={`w-full p-4 rounded-2xl border text-left flex items-center gap-3.5 transition cursor-pointer ${
                    goal === opt.label
                      ? "bg-cyan-500/10 border-cyan-500 text-white"
                      : "bg-slate-900/80 border-slate-800 hover:border-slate-700 text-slate-200"
                  }`}
                >
                  <span className="text-2xl">{opt.icon}</span>
                  <span className="text-sm font-semibold">{opt.label}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* ADIM 2: Hızlı Teşhis 1 */}
        {step === 2 && (
          <div className="space-y-6 text-center">
            <div className="w-16 h-16 mx-auto rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-3xl">
              😴
            </div>
            <h2 className="text-xl font-black text-white">
              {isTr
                ? "Gün ortasında (13:00 - 16:00) ani enerji çöküşü yaşıyor musun?"
                : "Do you experience midday energy crashes (1 PM - 4 PM)?"}
            </h2>
            <p className="text-xs text-slate-400">
              {isTr
                ? "Sirkadiyen ritim eğrini belirlemek için bu veri kritik."
                : "This helps calibrate your circadian focus curve."}
            </p>
            <div className="grid grid-cols-2 gap-3 pt-2">
              <button
                onClick={() => {
                  setEnergyCrash(true);
                  setPoints((p) => p + 10);
                  setStep(3);
                }}
                className="py-4 bg-slate-900 hover:bg-amber-500/10 border border-slate-800 hover:border-amber-500/40 rounded-2xl text-sm font-bold text-white transition cursor-pointer"
              >
                {isTr ? "Evet, sık sık" : "Yes, often"}
              </button>
              <button
                onClick={() => {
                  setEnergyCrash(false);
                  setPoints((p) => p + 10);
                  setStep(3);
                }}
                className="py-4 bg-slate-900 hover:bg-cyan-500/10 border border-slate-800 hover:border-cyan-500/40 rounded-2xl text-sm font-bold text-white transition cursor-pointer"
              >
                {isTr ? "Hayır, nadir" : "No, rarely"}
              </button>
            </div>
          </div>
        )}

        {/* ADIM 3: Hızlı Teşhis 2 */}
        {step === 3 && (
          <div className="space-y-6 text-center">
            <div className="w-16 h-16 mx-auto rounded-2xl bg-purple-500/10 border border-purple-500/30 flex items-center justify-center text-3xl">
              ☕
            </div>
            <h2 className="text-xl font-black text-white">
              {isTr
                ? "Akşam saatlerinde geç kafein veya yoğun ekran kullanımın oluyor mu?"
                : "Do you have late caffeine or heavy screen time before bed?"}
            </h2>
            <p className="text-xs text-slate-400">
              {isTr
                ? "Gece toparlanma kaliten doğrudan ertesi günün odak seviyesini etkiler."
                : "Overnight recovery directly impacts tomorrow's peak focus."}
            </p>
            <div className="grid grid-cols-2 gap-3 pt-2">
              <button
                onClick={() => {
                  setLateCaffeine(true);
                  setPoints((p) => p + 10);
                  setStep(4);
                }}
                className="py-4 bg-slate-900 hover:bg-purple-500/10 border border-slate-800 hover:border-purple-500/40 rounded-2xl text-sm font-bold text-white transition cursor-pointer"
              >
                {isTr ? "Evet" : "Yes"}
              </button>
              <button
                onClick={() => {
                  setLateCaffeine(false);
                  setPoints((p) => p + 10);
                  setStep(4);
                }}
                className="py-4 bg-slate-900 hover:bg-emerald-500/10 border border-slate-800 hover:border-emerald-500/40 rounded-2xl text-sm font-bold text-white transition cursor-pointer"
              >
                {isTr ? "Hayır" : "No"}
              </button>
            </div>
          </div>
        )}

        {/* ADIM 4: Uyku Saati Seçimi */}
        {step === 4 && (
          <div className="space-y-6 text-center">
            <div className="w-16 h-16 mx-auto rounded-2xl bg-indigo-500/10 border border-indigo-500/30 flex items-center justify-center text-3xl">
              🌙
            </div>
            <h2 className="text-xl font-black text-white">
              {isTr ? "Genelde saat kaçta uyuyorsun?" : "What time do you usually go to sleep?"}
            </h2>
            <div className="grid grid-cols-2 gap-3 pt-2">
              {["22:00", "23:00", "00:00", "01:00+"].map((t) => (
                <button
                  key={t}
                  onClick={() => {
                    setSleepCutoff(t);
                    setStep(5);
                  }}
                  className={`py-4 rounded-2xl border text-sm font-mono font-bold transition cursor-pointer ${
                    sleepCutoff === t
                      ? "bg-cyan-500/10 border-cyan-500 text-cyan-400"
                      : "bg-slate-900 border-slate-800 text-slate-200 hover:border-slate-700"
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* ADIM 5: Sirkadiyen & Rutin Tercihleri */}
        {step === 5 && (
          <div className="space-y-5">
            <div className="text-center">
              <span className="text-[11px] font-bold text-cyan-400 uppercase tracking-widest">
                {isTr ? "Sirkadiyen Kalibrasyon" : "Circadian Calibration"}
              </span>
              <h2 className="text-xl font-black text-white mt-1.5">
                {isTr ? "Uyku, kafein ve saat dilimini ayarla" : "Set sleep, caffeine & timezone"}
              </h2>
              <p className="text-xs text-slate-400 mt-1">
                {isTr
                  ? "İstersen daha sonra Ayarlar bölümünden değiştirebilirsin."
                  : "You can always update these later in Settings."}
              </p>
            </div>

            <div className="p-5 bg-slate-900/90 border border-slate-800 rounded-2xl space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <div className="flex justify-between items-center mb-1.5">
                    <span className="text-xs font-bold text-white">
                      {isTr ? "Hedef Uyku" : "Sleep Target"}
                    </span>
                    <span className="text-xs text-cyan-400 font-bold">{sleepTarget}</span>
                  </div>
                  <div className="bg-slate-950 border border-slate-800 rounded-xl p-2.5">
                    <select
                      value={sleepTarget}
                      onChange={(e) => setSleepTarget(e.target.value)}
                      className="bg-transparent text-xs text-cyan-400 font-bold text-center focus:outline-none w-full cursor-pointer"
                    >
                      <option value="5.0 Hours" className="bg-slate-900 text-white">5.0 Hours (5 Saat)</option>
                      <option value="5.5 Hours" className="bg-slate-900 text-white">5.5 Hours (5.5 Saat)</option>
                      <option value="6.0 Hours" className="bg-slate-900 text-white">6.0 Hours (6 Saat)</option>
                      <option value="6.5 Hours" className="bg-slate-900 text-white">6.5 Hours (6.5 Saat)</option>
                      <option value="7.0 Hours" className="bg-slate-900 text-white">7.0 Hours (7 Saat)</option>
                      <option value="7.5 Hours" className="bg-slate-900 text-white">7.5 Hours (7.5 Saat)</option>
                      <option value="8.0 Hours" className="bg-slate-900 text-white">8.0 Hours (8 Saat)</option>
                      <option value="8.5 Hours" className="bg-slate-900 text-white">8.5 Hours (8.5 Saat)</option>
                      <option value="9.0 Hours" className="bg-slate-900 text-white">9.0 Hours (9 Saat)</option>
                      <option value="9.5 Hours" className="bg-slate-900 text-white">9.5 Hours (9.5 Saat)</option>
                      <option value="10.0 Hours" className="bg-slate-900 text-white">10.0 Hours (10 Saat)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between items-center mb-1.5">
                    <span className="text-xs font-bold text-white">
                      {isTr ? "Kafein Limiti" : "Caffeine Cutoff"}
                    </span>
                    <span className="text-xs text-cyan-400 font-bold">{caffeineBuffer.split(" ")[0]}h</span>
                  </div>
                  <div className="bg-slate-950 border border-slate-800 rounded-xl p-2.5">
                    <select
                      value={caffeineBuffer}
                      onChange={(e) => setCaffeineBuffer(e.target.value)}
                      className="bg-transparent text-xs text-cyan-400 font-bold text-center focus:outline-none w-full cursor-pointer"
                    >
                      {["5.0", "5.5", "6.0", "6.5", "7.0", "7.5", "8.0", "8.5", "9.0", "9.5", "10.0"].map((h) => (
                        <option
                          key={h}
                          value={`${h} ${isTr ? "Saat Öncesi" : "Hours before sleep"}`}
                          className="bg-slate-900 text-white"
                        >
                          {h} {isTr ? "Saat Öncesi" : "Hours before sleep"}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              <div className="p-3 bg-indigo-950/40 border border-indigo-500/20 rounded-xl text-[11px] text-indigo-200">
                ☕ {isTr
                  ? `Aktif Özet: ${sleepTarget.replace("Hours", "saat")} uyku hedefi için kafeini uykudan ${caffeineBuffer.split(" ")[0]} saat önce kesmen önerilir.`
                  : `Active Summary: Cut caffeine ${caffeineBuffer.split(" ")[0]}h before bedtime to hit your ${sleepTarget} goal.`}
              </div>

              <div>
                <div className="flex justify-between items-center mb-1.5">
                  <span className="text-xs font-bold text-white">
                    {isTr ? "Zaman Dilimi (Timezone)" : "Timezone"}
                  </span>
                  <span className="text-[11px] text-cyan-400 font-bold">{timezone}</span>
                </div>
                <div className="bg-slate-950 border border-slate-800 rounded-xl p-2.5">
                  <select
                    value={timezone}
                    onChange={(e) => setTimezone(e.target.value)}
                    className="bg-transparent text-xs text-cyan-400 font-bold text-center focus:outline-none w-full cursor-pointer"
                  >
                    <option value="Europe/Istanbul" className="bg-slate-900 text-white">Europe/Istanbul (İstanbul, Türkiye)</option>
                    <option value="Europe/Berlin" className="bg-slate-900 text-white">Europe/Berlin (Berlin, Almanya)</option>
                    <option value="Europe/London" className="bg-slate-900 text-white">Europe/London (Londra, İngiltere)</option>
                    <option value="Europe/Paris" className="bg-slate-900 text-white">Europe/Paris (Paris, Fransa)</option>
                    <option value="America/New_York" className="bg-slate-900 text-white">America/New_York (New York, ABD)</option>
                    <option value="America/Los_Angeles" className="bg-slate-900 text-white">America/Los_Angeles (Los Angeles, ABD)</option>
                    <option value="Asia/Tokyo" className="bg-slate-900 text-white">Asia/Tokyo (Tokyo, Japonya)</option>
                    <option value="Asia/Dubai" className="bg-slate-900 text-white">Asia/Dubai (Dubai, BAE)</option>
                    <option value="Asia/Singapore" className="bg-slate-900 text-white">Asia/Singapore (Singapur)</option>
                    <option value="Australia/Sydney" className="bg-slate-900 text-white">Australia/Sydney (Sidney, Avustralya)</option>
                  </select>
                </div>
              </div>
            </div>

            <button
              onClick={() => {
                setPoints((p) => p + 10);
                setStep(6);
              }}
              className="w-full py-3.5 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold rounded-xl text-sm shadow-lg shadow-cyan-500/20 cursor-pointer"
            >
              {isTr ? "Devam Et →" : "Continue →"}
            </button>
          </div>
        )}

        {/* ADIM 6: Kronotip Seçimi */}
        {step === 6 && (
          <div className="space-y-6">
            <div className="text-center">
              <h2 className="text-xl font-black text-white">
                {isTr ? "Zihnin en çok ne zaman açılıyor?" : "When does your brain feel sharpest?"}
              </h2>
            </div>
            <div className="space-y-3">
              {[
                { id: "early_bird", icon: "🌅", label: isTr ? "Sabahçı (07:00 - 12:00)" : "Morning Lark (7 AM - 12 PM)" },
                { id: "balanced", icon: "☀️", label: isTr ? "Dengeli (10:00 - 17:00)" : "Balanced (10 AM - 5 PM)" },
                { id: "night_owl", icon: "🦉", label: isTr ? "Gececi (19:00 - 01:00)" : "Night Owl (7 PM - 1 AM)" },
              ].map((c) => (
                <button
                  key={c.id}
                  onClick={() => {
                    setChronotype(c.id);
                    setStep(7);
                  }}
                  className="w-full p-4 bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-cyan-500/50 rounded-2xl flex items-center gap-3 text-sm font-semibold text-white transition cursor-pointer"
                >
                  <span className="text-2xl">{c.icon}</span>
                  {c.label}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* ADIM 7: Sosyal Kanıt */}
        {step === 7 && (
          <div className="space-y-6 text-center">
            <div className="text-amber-400 text-2xl tracking-widest">★★★★★</div>
            <h2 className="text-xl font-black text-white">
              {isTr
                ? "Binlerce öğrenci ve çalışan ritmini OmniSync ile yönetiyor"
                : "Thousands optimize their rhythm with OmniSync"}
            </h2>
            <div className="p-4 bg-slate-900 border border-slate-800 rounded-2xl text-left space-y-2">
              <p className="text-xs text-slate-300 italic leading-relaxed">
                {isTr
                  ? '"Sınav döneminde ağır konuları artık enerji çöküşü yaşadığım saatlere değil, AI\'ın önerdiği odak pencerelerine koyuyorum. Verimim iki katına çıktı."'
                  : '"I stopped forcing hard tasks during midday crashes. Following the AI focus windows doubled my daily output."'}
              </p>
              <div className="text-[11px] font-bold text-cyan-400">— Mert K., OmniSync Pro</div>
            </div>
            <button
              onClick={() => setStep(8)}
              className="w-full py-3.5 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold rounded-xl text-sm shadow-lg shadow-cyan-500/20 cursor-pointer"
            >
              {isTr ? "AI Ritim Planımı Oluştur →" : "Build My AI Rhythm Plan →"}
            </button>
          </div>
        )}

        {/* ADIM 8: 3 Aşamalı Etkileşimli AI Analiz Ekranı */}
        {step === 8 && (
          <div className="space-y-6 text-center">
            <div className="relative w-24 h-24 mx-auto flex items-center justify-center">
              <div className="absolute inset-0 rounded-full border-4 border-slate-800" />
              <div className="absolute inset-0 rounded-full border-4 border-cyan-400 border-t-transparent animate-spin" />
              <span className="text-xl font-black text-cyan-400">%{analysisProgress}</span>
            </div>
            <h2 className="text-lg font-black text-white">
              {isTr ? "Gemini AI Programını Hazırlıyor..." : "Gemini AI is Building Your Plan..."}
            </h2>
            <div className="space-y-2.5 text-left text-xs max-w-xs mx-auto">
              <div className={`p-3 rounded-xl border ${analysisPhase >= 1 ? "border-cyan-500/40 bg-cyan-500/5 text-cyan-300" : "border-slate-800 text-slate-500"}`}>
                {analysisPhase >= 2 ? "✓" : "⏳"} {isTr ? "Sirkadiyen eğri hesaplanıyor..." : "Calculating circadian curve..."}
              </div>
              <div className={`p-3 rounded-xl border ${analysisPhase >= 2 ? "border-cyan-500/40 bg-cyan-500/5 text-cyan-300" : "border-slate-800 text-slate-500"}`}>
                {analysisPhase >= 3 ? "✓" : "⏳"} {isTr ? "Peak Focus pencereleri eşleştiriliyor..." : "Mapping Peak Focus windows..."}
              </div>
              <div className={`p-3 rounded-xl border ${analysisPhase >= 3 ? "border-emerald-500/40 bg-emerald-500/5 text-emerald-300" : "border-slate-800 text-slate-500"}`}>
                {analysisProgress === 100 ? "✓" : "⏳"} {isTr ? "Günlük AI çizelgen oluşturuldu!" : "Daily AI schedule finalized!"}
              </div>
            </div>
            {analysisProgress === 100 && (
              <button
                onClick={() => setStep(9)}
                className="w-full py-3.5 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold rounded-xl text-sm shadow-lg cursor-pointer"
              >
                {isTr ? "Analiz Sonucumu Gör →" : "See My Rhythm Score →"}
              </button>
            )}
          </div>
        )}

        {/* ADIM 9: Teşhis Skoru (Acı Noktası) */}
        {step === 9 && (
          <div className="space-y-6 text-center">
            <span className="px-3 py-1 bg-red-500/10 border border-red-500/30 text-red-400 rounded-full text-[11px] font-bold uppercase tracking-wider">
              {isTr ? "Ritim Teşhis Sonucu" : "Rhythm Diagnosis"}
            </span>
            <div className="text-5xl font-black text-white">
              %{rhythmScore}
            </div>
            <h2 className="text-lg font-bold text-slate-200">
              {isTr ? "Mevcut Ritim Verimliliğin" : "Current Rhythm Efficiency"}
            </h2>
            <p className="text-xs text-slate-400 leading-relaxed">
              {isTr
                ? `Mevcut alışkanlıklarınla zihinsel kapasitenin önemli bir kısmını yanlış saatlerde harcıyorsun. OmniSync'in kişiselleştirilmiş planıyla 4 haftada %85+ verimliliğe ulaşabilirsin.`
                : `With current habits, you're losing focus capacity to poorly timed tasks. OmniSync can boost your efficiency to 85%+ within 4 weeks.`}
            </p>
            <button
              onClick={() => setStep(10)}
              className="w-full py-3.5 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold rounded-xl text-sm shadow-lg cursor-pointer"
            >
              {isTr ? "Kişisel Planımı Aç →" : "Unlock My Plan →"}
            </button>
          </div>
        )}

        {/* ADIM 10: Kişiselleştirilmiş Paywall */}
        {step === 10 && (
          <div className="space-y-5">
            <div className="text-center space-y-1">
              <span className="inline-block px-3 py-1 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 rounded-full text-[11px] font-mono font-bold">
                {isTr ? `Hoş geldin indirimi: ${formatTimer(timeLeft)}` : `Welcome offer ends in ${formatTimer(timeLeft)}`}
              </span>
              <h2 className="text-2xl font-black text-white pt-1">
                {isTr ? "Planın Hazır!" : "Your Plan is Ready!"}
              </h2>
            </div>

            <div className="grid grid-cols-2 gap-3 text-center text-xs">
              <div className="p-3 bg-slate-900 border border-slate-800 rounded-xl">
                <div className="text-slate-400">{isTr ? "Şu An" : "Today"}</div>
                <div className="text-xl font-black text-red-400 mt-1">%{rhythmScore}</div>
              </div>
              <div className="p-3 bg-cyan-950/40 border border-cyan-500/40 rounded-xl">
                <div className="text-cyan-300">{isTr ? "4 Hafta Sonra" : "In 4 Weeks"}</div>
                <div className="text-xl font-black text-emerald-400 mt-1">%89</div>
              </div>
            </div>

            <div className="space-y-3">
              <button
                disabled={saving}
                onClick={() => handleSelectPlan("pro")}
                className="w-full p-4 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-2xl text-left shadow-lg shadow-cyan-500/20 cursor-pointer disabled:opacity-50"
              >
                <div className="flex justify-between items-center">
                  <span className="text-sm font-black text-white">OmniSync PRO</span>
                  <span className="text-xs font-bold bg-white/20 px-2 py-0.5 rounded-full text-white">
                    {isTr ? "7 Gün Ücretsiz" : "7-Day Free Trial"}
                  </span>
                </div>
                <div className="text-xs text-cyan-100 mt-1">
                  $5 / {isTr ? "ay" : "mo"} — {isTr ? "10 günlük AI görev + Tükenmişlik uyarısı" : "10 daily AI tasks + Burnout alerts"}
                </div>
              </button>

              <button
                disabled={saving}
                onClick={() => handleSelectPlan("plus")}
                className="w-full p-4 bg-slate-900 border border-purple-500/50 rounded-2xl text-left cursor-pointer disabled:opacity-50"
              >
                <div className="flex justify-between items-center">
                  <span className="text-sm font-black text-purple-400">OmniSync PLUS</span>
                  <span className="text-xs font-bold text-purple-300">$8 / {isTr ? "ay" : "mo"}</span>
                </div>
                <div className="text-xs text-slate-400 mt-1">
                  {isTr ? "25 günlük görev + 10 kişilik Social Party odak odaları" : "25 daily tasks + 10-person Social Party rooms"}
                </div>
              </button>
            </div>

            <button
              disabled={saving}
              onClick={() => saveMetadataAndContinue()}
              className="w-full py-2 text-center text-xs text-slate-400 hover:text-white cursor-pointer"
            >
              {saving
                ? isTr
                  ? "Kaydediliyor..."
                  : "Saving..."
                : isTr
                ? "Şimdilik Ücretsiz (Basic) Planla Devam Et →"
                : "Continue with Free (Basic) Plan →"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
