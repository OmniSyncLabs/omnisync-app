"use client";
import { ConnectWearableButton } from "@/components/ConnectWearableButton";
import { generateGeminiPlan } from '@/app/actions/gemini';
import SocialParty from "@/components/SocialParty";
import { useState, useEffect } from "react";
import { supabase } from "@/lib/supabase";
import { useRouter, useParams } from "next/navigation";

export default function DashboardPage() {
  const router = useRouter();
  const params = useParams();
  const locale = (params?.locale as string) || "tr";
  const isTr = locale === "tr";

  const t = {
    overview: isTr ? "Genel Bakış" : "Overview",
    habits: isTr ? "Alışkanlıklar & AI Planlama" : "Habits & AI Schedule",
    analytics: isTr ? "Biyometri & HRV Analizi" : "Biometrics & HRV",
    group: isTr ? "Social Party (10 Kişi)" : "Social Party (10 People)",
    settings: isTr ? "Ayarlar & Tercihler" : "Settings & Preferences",
    welcome: isTr ? "Hoş geldin" : "Welcome",
    subTitle: isTr ? "bugün ritmini koruma zamanı." : "time to keep your rhythm today.",
    logOut: isTr ? "Çıkış Yap" : "Log Out",
    annual: isTr ? "Yıllık" : "Annual",
    monthly: isTr ? "Aylık" : "Monthly",
    save20: isTr ? "%20 Tasarruf Et" : "Save 20%",
    activePlan: isTr ? "Mevcut Plan" : "Active Plan",
    upgrade: isTr ? "Aboneliği Yönet / Yükselt" : "Manage / Upgrade Subscription",
    completedRoutines: isTr ? "Tamamlanan Rutinler" : "Completed Routines",
    focusLevelText: isTr ? "Zihinsel Odak Seviyesi (AI Belirlenir)" : "Mental Focus Level (AI Evaluated)",
    addHabitTitle: isTr ? "Yapay Zeka ile Otomatik Görev Ekle" : "Add Task Auto-Scheduled by AI",
    addHabitBtn: isTr ? "Yapay Zeka Akıllı Analiz Et ve Ekle" : "Add with AI Intelligent Scheduler",
    addingAl: isTr ? "AI Görevi Yorumluyor, Kategori & Seviye Belirliyor..." : "AI Analyzing Task, Category & Difficulty...",
    taskTitlePlaceholder: isTr ? "Görev Adı (Max 50 Karakter)" : "Task Title (Max 50 Chars)",
    groupTitle: isTr ? "10 Kişilik Odak Grubu Takibi" : "Social Party Focus Rooms & Live Sync",
    groupSub: isTr ? "Arkadaş grubunun gün içindeki canlı durumunu, odak seviyelerini ve rutinlerini incele." : "Track your friend group's live focus status, HRV, and active routines.",
    lockedTitle: isTr ? "Bu Özellik Plus Üyeliğe Özeldir" : "Feature Locked to Plus Members",
    lockedSub: isTr ? "Canlı grup odalarını ve arkadaşınızın anlık odak durumunu görmek için Plus planına yükseltin." : "Upgrade to Plus membership to view live focus rooms and real-time group sync.",
    getPlus: isTr ? "Plus Üyeliğe Geç" : "Upgrade to Plus",
    sec1Title: isTr ? "01 Biyometrik & Sağlık Senkronizasyonu" : "01 Biometric & Health Sync",
    appleHealth: isTr ? "Apple Health / Google Fit Entegrasyonu" : "Apple Health / Google Fit Integration",
    appleHealthSub: isTr ? "Aktif Sağlık verisi senkronize ediliyor" : "Active Health sync enabled",
    autoFocus: isTr ? "Otomatik Odak Modu Senkronizasyonu" : "Auto Focus Mode Sync",
    autoFocusSub: isTr ? "Rahatsız Etmeyin modunu odak saatleriyle eşitle" : "Sync Do Not Disturb with focus windows",
    sec2Title: isTr ? "02 Sirkadiyen Ritim & Rutin Tercihleri" : "02 Circadian & Routine Preferences",
    sleepTargetTitle: isTr ? "Hedef Uyku Süresi" : "Sleep Target Hours",
    caffeineTitle: isTr ? "Kafein Kesme Limiti (Uykudan Önce)" : "Caffeine Cutoff Buffer",
    hoursBeforeSleep: isTr ? "Saat Öncesi" : "Hours before sleep",
    timezoneTitle: isTr ? "Zaman Dilimi (Timezone)" : "Timezone",
    aiVoiceTitle: isTr ? "Sesli Günlük AI Sabah Özeti" : "AI Daily Voice Morning Briefing",
    aiVoiceSub: isTr ? "08:00 Günün planı sesli senkronize edilir" : "8:00 AM Your day, in sync",
    sec3Title: isTr ? "03 Hesap & Güvenlik" : "03 Account & Security",
    linkedAccounts: isTr ? "Bağlı Hesaplar" : "Linked accounts",
    connectedAs: isTr ? "Google bağlantısı:" : "Google: connected as",
    demoSession: isTr ? "Demo oturumu Canlı kimlik doğrulama servisi pasif" : "Demo session. No live authentication service",
    notifications: isTr ? "Bildirim Tercihleri" : "Notifications",
    privacy: isTr ? "Gizlilik & Güvenlik" : "Privacy & Security",
    helpSupport: isTr ? "Yardım & Destek" : "Help & Support",
    membershipHeader: isTr ? "ABONELİK PAKETLERİNİZ" : "YOUR MEMBERSHIP",
    proTitle: "PRO",
    plusTitle: "PLUS",
    mostPopular: isTr ? "EN POPÜLER" : "★ MOST POPULAR",
    perMonth: isTr ? "/ ay" : "/ month",
    billedAnnuallyPro: isTr ? "Yıllık faturalandırılır ($48/yıl)" : "Billed annually ($48/year)",
    billedAnnuallyPlus: isTr ? "Yıllık faturalandırılır ($76.8/yıl)" : "Billed annually ($76.8/year)",
    proHeader: isTr ? "→ Basic paketteki her şey, ayrıca:" : "→ Everything in Basic, plus:",
    plusHeader: isTr ? "→ Pro paketteki her şey, ayrıca:" : "→ Everything in Pro, plus:",
    trialBtn: isTr ? "7 Günlük Ücretsiz Denemeyi Başlat" : "Start 7-Day Free Trial",
    getPlusBtn: isTr ? "Plus Üyeliği Al" : "Get Plus Membership",
    proF1: isTr ? "10 adede kadar otomatik zamanlanmış etkinlik & takvim eşitleme" : "Up to 10 auto-scheduled events & calendar sync",
    proF2: isTr ? "Otomatik DND & Odak Modu Eşitleme (Saat/Telefon)" : "Auto DND & Focus Mode Sync (Watch/Phone)",
    proF3: isTr ? "Günlük AI Sesli Sabah Özeti" : "Daily AI Voice Morning Briefing",
    proF4: isTr ? "Tükenmişlik Erken Uyarı Sistemi (3 günlük HRV)" : "Burnout Early Warning System (3-day HRV)",
    proF5: isTr ? "Sınırsız Pro AI Danışmanı" : "Unlimited Pro AI Advisor",
    proF6: isTr ? "Çoklu cihaz eşitleme (2+ cihaz)" : "Multi-device sync (2+ devices)",
    plusF1: isTr ? "25 etkinliğe kadar / sınırsız güç görevleri" : "Up to 25 events / unlimited power tasks",
    plusF2: isTr ? "Bio-Sync Partner Eşleşmesi" : "Bio-Sync Partner Matching",
    plusF3: isTr ? "Social Party Odak Odaları & Canlı Rutin Eşitleme" : "Social Party Focus Rooms & Live Routine Sync",
    plusF4: isTr ? "Öncelikli Sesli AI Danışmanı" : "Priority Voice Chat AI Consultant",
    plusF5: isTr ? "Dışa aktarılabilir HRV & Sağlık PDF Raporları" : "Exportable HRV & Health PDF Reports",
  };

  const daysOfWeek = [
    { id: "Pzt", label: isTr ? "Pazartesi" : "Monday", short: isTr ? "Pzt" : "Mon" },
    { id: "Sal", label: isTr ? "Salı" : "Tuesday", short: isTr ? "Sal" : "Tue" },
    { id: "Çar", label: isTr ? "Çarşamba" : "Wednesday", short: isTr ? "Çar" : "Wed" },
    { id: "Per", label: isTr ? "Perşembe" : "Thursday", short: isTr ? "Per" : "Thu" },
    { id: "Cum", label: isTr ? "Cuma" : "Friday", short: isTr ? "Cum" : "Fri" },
    { id: "Cmt", label: isTr ? "Cumartesi" : "Saturday", short: isTr ? "Cmt" : "Sat" },
    { id: "Paz", label: isTr ? "Pazar" : "Sunday", short: isTr ? "Paz" : "Sun" },
  ];

  const [currentDateTime, setCurrentDateTime] = useState<string>("");
  const [selectedDay, setSelectedDay] = useState<string>("Pzt");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const formatted = now.toLocaleDateString(isTr ? "tr-TR" : "en-US", {
        weekday: "short",
        day: "numeric",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      });
      setCurrentDateTime(formatted);
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);

    const now = new Date();
    const dayMap = [6, 0, 1, 2, 3, 4, 5];
    const currentDayIndex = dayMap[now.getDay()];
    if (daysOfWeek[currentDayIndex]) {
      setSelectedDay(daysOfWeek[currentDayIndex].id);
    }

    return () => clearInterval(interval);
  }, [isTr]);

  const [userName, setUserName] = useState<string>("Kullanıcı");
  const [userEmail, setUserEmail] = useState<string>("demo@example.com");
  const [userPlan, setUserPlan] = useState<string>("free");
  const [userGoal, setUserGoal] = useState<string>("");
  const [userAvatar, setUserAvatar] = useState<string>(""); 
  const [loading, setLoading] = useState<boolean>(true);
  const [updateMsg, setUpdateMsg] = useState<string>("");
  const [isAnnual, setIsAnnual] = useState<boolean>(false);

    // Paddle.js v2 script yükleyici
  useEffect(() => {
    if (typeof window === "undefined") return;
    if ((window as any).Paddle) return;

    const script = document.createElement("script");
    script.src = "https://cdn.paddle.com/paddle/v2/paddle.js";
    script.async = true;
    script.onload = () => {
      const Paddle = (window as any).Paddle;
      if (Paddle) {
        if (process.env.NEXT_PUBLIC_PADDLE_ENV === "sandbox") {
          Paddle.Environment.set("sandbox");
        }
        Paddle.Initialize({
          token: process.env.NEXT_PUBLIC_PADDLE_CLIENT_TOKEN || "",
          eventCallback: (event: any) => {
            if (event.name === "checkout.completed") {
              // Webhook'un Supabase'i güncellemesi için kısa bir süre bekleyip oturumu yenile
              setTimeout(async () => {
                await supabase.auth.refreshSession();
                const { data: { user } } = await supabase.auth.getUser();
                if (user?.user_metadata?.plan) {
                  setUserPlan(user.user_metadata.plan);
                  localStorage.setItem("omni_user_plan", user.user_metadata.plan);
                  setShowUpgradeModal(false);
                  setUpdateMsg(
                    isTr
                      ? `Planınız ${user.user_metadata.plan.toUpperCase()} olarak güncellendi!`
                      : `Your plan has been updated to ${user.user_metadata.plan.toUpperCase()}!`
                  );
                  setTimeout(() => setUpdateMsg(""), 5000);
                }
              }, 2000);
            }
          },
        });
      }
    };
    document.head.appendChild(script);
  }, [isTr]);


  const [isNavOpen, setIsNavOpen] = useState<boolean>(false);

  const [healthSync, setHealthSync] = useState<boolean>(true);
  const [autoFocusSync, setAutoFocusSync] = useState<boolean>(true);
  const [aiVoiceBriefing, setAiVoiceBriefing] = useState<boolean>(true);
  const [sleepTarget, setSleepTarget] = useState<string>("8.0 Hours");
  const [caffeineBuffer, setCaffeineBuffer] = useState<string>("8.0 Hours before sleep");
  const [timezone, setTimezone] = useState<string>("Europe/Istanbul");
  const [wearableDevice, setWearableDevice] = useState<string>("No wearable");
  const [settingsSaved, setSettingsSaved] = useState<boolean>(false);
  const [openSettingPanel, setOpenSettingPanel] = useState<"notifications" | "privacy" | "support" | null>(null);
  const [isCircadianOpen, setIsCircadianOpen] = useState<boolean>(false);
  const [showUpgradeModal, setShowUpgradeModal] = useState<boolean>(false);
  const [showDowngradeModal, setShowDowngradeModal] = useState<boolean>(false);
  const [downgradeReason, setDowngradeReason] = useState<string>("");
  const [downgradeNote, setDowngradeNote] = useState<string>("");
  const [activeTab, setActiveTab] = useState<"overview" | "habits" | "analytics" | "group" | "settings">("overview");

  const [aiEvaluatedFocus, setAiEvaluatedFocus] = useState<number | null>(null);
  const [isAiEvaluating, setIsAiEvaluating] = useState<boolean>(false);
  const [hrvScore, setHrvScore] = useState<number>(68);

  const [btDeviceName, setBtDeviceName] = useState<string>("");
  const [btConnected, setBtConnected] = useState<boolean>(false);
  const [btConnecting, setBtConnecting] = useState<boolean>(false);
  const [btLiveBpm, setBtLiveBpm] = useState<number | null>(null);
  const [btLiveHrv, setBtLiveHrv] = useState<number | null>(null);
  const [btError, setBtError] = useState<string>("");
  const [btDeviceRef, setBtDeviceRef] = useState<any>(null);
  const [btDemoActive, setBtDemoActive] = useState<boolean>(false);
  const btDemoTimerRef = useState<{ id: any }>({ id: null })[0];

  const [hrvHistory, setHrvHistory] = useState<
    { date: string; label: string; bpm: number; hrvMs: number | null; count: number }[]
  >([]);

  // Kayıtlı HRV geçmişini yükle
  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      const saved = JSON.parse(localStorage.getItem("omni_hrv_history") || "[]");
      if (Array.isArray(saved)) setHrvHistory(saved);
    } catch (err) {
      console.error("HRV geçmişi yükleme hatası:", err);
    }
  }, []);

  // Anlık bpm ve RR (ms) geldikçe bugünün ortalamasını kaydet
  useEffect(() => {
    if (!btConnected || !btLiveBpm) return;
    const todayKey = new Date().toISOString().slice(0, 10); // YYYY-MM-DD
    const dayLabel = new Date().toLocaleDateString(isTr ? "tr-TR" : "en-US", {
      weekday: "short",
    });

    setHrvHistory((prev) => {
      const existingIndex = prev.findIndex((item) => item.date === todayKey);
      let next = [...prev];

      if (existingIndex >= 0) {
        const cur = next[existingIndex];
        const newCount = cur.count + 1;
        const avgBpm = Math.round((cur.bpm * cur.count + btLiveBpm) / newCount);
        const avgHrv =
          btLiveHrv != null
            ? Math.round(
                ((cur.hrvMs ?? btLiveHrv) * cur.count + btLiveHrv) / newCount
              )
            : cur.hrvMs;

        next[existingIndex] = {
          ...cur,
          bpm: avgBpm,
          hrvMs: avgHrv,
          count: newCount,
        };
      } else {
        next.push({
          date: todayKey,
          label: dayLabel,
          bpm: btLiveBpm,
          hrvMs: btLiveHrv ?? null,
          count: 1,
        });
        // Son 7 günü tut
        if (next.length > 7) next = next.slice(next.length - 7);
      }

      if (typeof window !== "undefined") {
        localStorage.setItem("omni_hrv_history", JSON.stringify(next));
      }
      return next;
    });
  }, [btConnected, btLiveBpm, btLiveHrv, isTr]);

  const handleToggleDemoPulse = () => {
    if (btDemoActive) {
      if (btDemoTimerRef.id) clearInterval(btDemoTimerRef.id);
      btDemoTimerRef.id = null;
      setBtDemoActive(false);
      setBtConnected(false);
      setBtLiveBpm(null);
      setBtLiveHrv(null);
      setBtDeviceName("");
      return;
    }

    setBtError("");
    setBtDemoActive(true);
    setBtConnected(true);
    setBtDeviceName("Akeon Demo Sensor");
    setBtLiveBpm(72);
    setBtLiveHrv(833);
    setHrvScore(72);

    btDemoTimerRef.id = setInterval(() => {
      const nextBpm = Math.floor(64 + Math.random() * 18); // 64 - 81 BPM
      const nextRr = Math.round(60000 / nextBpm); // ms
      setBtLiveBpm(nextBpm);
      setBtLiveHrv(nextRr);
      setHrvScore(nextBpm);
    }, 1500);
  };

  const handleConnectBluetooth = async () => {
    setBtError("");
    if (typeof navigator === "undefined" || !(navigator as any).bluetooth) {
      setBtError(
        isTr
          ? "Tarayıcınız Web Bluetooth desteklemiyor. Chrome, Edge veya Opera kullanın."
          : "Web Bluetooth is not supported in this browser. Use Chrome, Edge, or Opera."
      );
      return;
    }

    try {
      setBtConnecting(true);
      const device = await (navigator as any).bluetooth.requestDevice({
        filters: [{ services: ["heart_rate"] }],
        optionalServices: ["battery_service"],
      });

      const server = await device.gatt.connect();
      const service = await server.getPrimaryService("heart_rate");
      const characteristic = await service.getCharacteristic("heart_rate_measurement");

      await characteristic.startNotifications();
      characteristic.addEventListener("characteristicvaluechanged", (event: any) => {
        const value: DataView = event.target.value;
        const flags = value.getUint8(0);
        const rate16Bits = flags & 0x1;
        let offset = 1;
        let bpm = 0;

        if (rate16Bits) {
          bpm = value.getUint16(offset, true);
          offset += 2;
        } else {
          bpm = value.getUint8(offset);
          offset += 1;
        }

        // Energy expended varsa atla
        if (flags & 0x08) offset += 2;

        // RR interval (HRV hesaplama için)
        if (flags & 0x10 && value.byteLength >= offset + 2) {
          const rrIntervals: number[] = [];
          while (offset + 1 < value.byteLength) {
            const rr = (value.getUint16(offset, true) / 1024) * 1000; // ms
            rrIntervals.push(rr);
            offset += 2;
          }
          if (rrIntervals.length > 0) {
            const avgRr = Math.round(rrIntervals.reduce((a, b) => a + b, 0) / rrIntervals.length);
            setBtLiveHrv(avgRr);
          }
        }

        setBtLiveBpm(bpm);
        setHrvScore(bpm);
      });

      device.addEventListener("gattserverdisconnected", () => {
        setBtConnected(false);
        setBtLiveBpm(null);
      });

      setBtDeviceRef(device);
      setBtDeviceName(device.name || "Bluetooth Wearable");
      setBtConnected(true);
      setBtDemoActive(false);
      if (wearableDevice === "No wearable") {
        setWearableDevice(device.name || "Bluetooth Wearable");
        saveSettings({ wearableDevice: device.name || "Bluetooth Wearable" });
      }
    } catch (err: any) {
      if (err?.name !== "NotFoundError") {
        setBtError(
          isTr
            ? "Bağlantı kurulamadı. Cihazın açık ve eşleşmeye hazır olduğundan emin olun."
            : "Could not connect. Make sure your device is on and ready to pair."
        );
      }
    } finally {
      setBtConnecting(false);
    }
  };

  const handleDisconnectBluetooth = () => {
    try {
      if (btDeviceRef?.gatt?.connected) {
        btDeviceRef.gatt.disconnect();
      }
    } catch (err) {
      console.error("Bluetooth disconnect error:", err);
    }
    if (btDemoTimerRef.id) {
      clearInterval(btDemoTimerRef.id);
      btDemoTimerRef.id = null;
    }
    setBtDemoActive(false);
    setBtConnected(false);
    setBtLiveBpm(null);
    setBtLiveHrv(null);
    setBtDeviceName("");
    setBtDeviceRef(null);
  };

  const [realtimeAiTip, setRealtimeAiTip] = useState<string>("");
  const [isTipLoading, setIsTipLoading] = useState<boolean>(false);

  const [editingHabit, setEditingHabit] = useState<any | null>(null);
  const [editTitle, setEditTitle] = useState("");
  const [editStart, setEditStart] = useState("08:00");
  const [editEnd, setEditEnd] = useState("09:00");

  const [isAdminOpen, setIsAdminOpen] = useState<boolean>(false);
  const [adminPassword, setAdminPassword] = useState<string>("");
  const [selectedAdminPlan, setSelectedAdminPlan] = useState<"free" | "pro" | "plus">("pro");
  const [adminError, setAdminError] = useState<string>("");
  const [adminLoading, setAdminLoading] = useState<boolean>(false);

  const ADMIN_SECRET = "omni2026admin";

  const saveSettings = async (updates: Record<string, any>) => {
    if (typeof window === "undefined") return;
    const current = JSON.parse(localStorage.getItem("omni_user_settings") || "{}");
    const merged = { ...current, ...updates };
    localStorage.setItem("omni_user_settings", JSON.stringify(merged));

    setSettingsSaved(true);
    setTimeout(() => setSettingsSaved(false), 2000);

    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        await supabase.auth.updateUser({ data: { settings: merged } });
      }
    } catch (err) {
      console.error("Ayar kaydetme hatası:", err);
    }
  };

  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      const saved = JSON.parse(localStorage.getItem("omni_user_settings") || "{}");
      if (typeof saved.healthSync === "boolean") setHealthSync(saved.healthSync);
      if (typeof saved.autoFocusSync === "boolean") setAutoFocusSync(saved.autoFocusSync);
      if (typeof saved.aiVoiceBriefing === "boolean") setAiVoiceBriefing(saved.aiVoiceBriefing);
      if (saved.sleepTarget) setSleepTarget(saved.sleepTarget);
      if (saved.caffeineBuffer) setCaffeineBuffer(saved.caffeineBuffer);
      if (saved.timezone) setTimezone(saved.timezone);
      if (saved.wearableDevice) setWearableDevice(saved.wearableDevice);
    } catch (err) {
      console.error("Ayar yükleme hatası:", err);
    }
  }, []);

  const getPlanLimit = (plan: string) => {
    if (plan === "pro") return 10;
    if (plan === "plus") return 25;
    return 4;
  };

  const normalizeTime = (timeStr: string) => {
    if (!timeStr) return "00:00";
    return timeStr.replace(/\./g, ":").trim();
  };

  const parseMin = (tStr: string) => {
    const [hh, mm] = tStr.split(":").map(Number);
    return (hh || 0) * 60 + (mm || 0);
  };

  const formatTimeMinutes = (totalMin: number) => {
    const normalizedMin = ((totalMin % 1440) + 1440) % 1440;
    const h = Math.floor(normalizedMin / 60).toString().padStart(2, "0");
    const m = (normalizedMin % 60).toString().padStart(2, "0");
    return `${h}:${m}`;
  };

  const handleAdminBypass = async () => {
    if (adminPassword !== ADMIN_SECRET) {
      setAdminError("Hatalı Admin Şifresi!");
      return;
    }

    setAdminLoading(true);
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        await supabase.auth.updateUser({
          data: { plan: selectedAdminPlan },
        });
      }

      if (typeof window !== "undefined") {
        localStorage.setItem("omni_user_plan", selectedAdminPlan);
      }

      setUserPlan(selectedAdminPlan);
      alert(`Başarılı! Planınız "${selectedAdminPlan.toUpperCase()}" olarak değiştirildi.`);
      setIsAdminOpen(false);
      setAdminPassword("");
      setAdminError("");
      window.location.reload();
    } catch (error) {
      console.error("Admin bypass hatası:", error);
      setAdminError("Plan güncellenirken hata oluştu.");
    } finally {
      setAdminLoading(false);
    }
  };

  const [habits, setHabits] = useState<any[]>([]);
  const [isHabitsLoaded, setIsHabitsLoaded] = useState(false);

  const [newHabitTitle, setNewHabitTitle] = useState("");
  const [aiScheduling, setAiScheduling] = useState<boolean>(false);

  const currentDayHabits = habits.filter((h) => h.day === selectedDay);
  // 3 Günlük HRV Tükenmişlik Erken Uyarı Analizi (Pro / Plus)
  const getBurnoutStatus = () => {
    const validDays = hrvHistory.filter((d) => d.hrvMs != null);
    if (validDays.length < 3) {
      return {
        ready: false,
        level: "calibrating" as const,
        avgHrv: 0,
        trend: 0,
      };
    }

    const last3 = validDays.slice(-3);
    const avgHrv = Math.round(
      last3.reduce((sum, d) => sum + (d.hrvMs || 0), 0) / last3.length
    );
    const trend = (last3[2].hrvMs || 0) - (last3[0].hrvMs || 0);

    // Son 3 günde ciddi düşüş varsa uyarı ver
    const level =
      trend <= -120 || avgHrv < 650
        ? ("high" as const)
        : trend <= -50 || avgHrv < 750
        ? ("medium" as const)
        : ("low" as const);

    return { ready: true, level, avgHrv, trend };
  };

  const burnoutStatus = getBurnoutStatus();
    // HRV & Sağlık PDF Raporu İndir (Plus) - Doğrudan PDF + Dinamik Özet
  const handleExportHrvPdf = async () => {
    if (userPlan !== "plus") {
      setShowUpgradeModal(true);
      return;
    }

    // 1. Dinamik Rapor Özeti Oluştur
    let dynamicSummary = "";
    if (hrvHistory.length === 0) {
      dynamicSummary = isTr
        ? "Henüz kayıtlı nabız veya HRV ölçümü bulunmuyor. Bluetooth sensör veya saat bağladığınızda ölçümleriniz otomatik olarak analiz edilip bu alanda özetlenecektir."
        : "No heart rate or HRV measurements recorded yet. Connect a Bluetooth sensor or wearable to generate personalized insights here.";
    } else {
      const avgBpm = Math.round(
        hrvHistory.reduce((s, d) => s + d.bpm, 0) / hrvHistory.length
      );
      const minBpm = Math.min(...hrvHistory.map((d) => d.bpm));
      const maxBpm = Math.max(...hrvHistory.map((d) => d.bpm));
      const hrvDays = hrvHistory.filter((d) => d.hrvMs != null);
      const avgHrv =
        hrvDays.length > 0
          ? Math.round(hrvDays.reduce((s, d) => s + (d.hrvMs || 0), 0) / hrvDays.length)
          : null;

      if (isTr) {
        dynamicSummary = `Toplam ${hrvHistory.length} günlük verinize göre ortalama nabzınız ${avgBpm} bpm (en düşük ${minBpm} bpm, en yüksek ${maxBpm} bpm) olarak ölçüldü.`;
        if (avgHrv !== null) {
          dynamicSummary += ` Ortalama RR-Aralığı (HRV) değeriniz ${avgHrv} ms seviyesinde.`;
        }
        if (burnoutStatus.ready) {
          if (burnoutStatus.level === "high") {
            dynamicSummary += ` Son 3 günlük trendinizde belirgin bir düşüş (${burnoutStatus.trend} ms) var; vücudunuz yorgunluk sinyali veriyor. Önümüzdeki 24-48 saat ağır görevleri hafifletip uyku ve dinlenmeye öncelik vermeniz önerilir.`;
          } else if (burnoutStatus.level === "medium") {
            dynamicSummary += ` Son 3 günlük eğilimde hafif bir yorgunluk (${burnoutStatus.trend > 0 ? "+" : ""}${burnoutStatus.trend} ms) gözlemleniyor. Mola aralıklarını koruyup kafein saatine dikkat etmek toparlanmanızı hızlandıracaktır.`;
          } else {
            dynamicSummary += ` Toparlanma dengeniz oldukça iyi ve stabil görünüyor. Mevcut rutin temponuzu ve odak bloklarınızı güvenle sürdürebilirsiniz.`;
          }
        } else {
          dynamicSummary += ` 3 günlük tükenmişlik risk analizinin tamamlanması için ${Math.max(0, 3 - hrvDays.length)} günlük daha HRV ölçümü gerekiyor.`;
        }
      } else {
        dynamicSummary = `Based on ${hrvHistory.length} day(s) of data, your average heart rate is ${avgBpm} bpm (min ${minBpm}, max ${maxBpm}).`;
        if (avgHrv !== null) {
          dynamicSummary += ` Your average RR-Interval (HRV) is ${avgHrv} ms.`;
        }
        if (burnoutStatus.ready) {
          if (burnoutStatus.level === "high") {
            dynamicSummary += ` Your 3-day trend shows a notable drop (${burnoutStatus.trend} ms), indicating elevated fatigue. Prioritize rest and reduce heavy tasks over the next 24-48 hours.`;
          } else if (burnoutStatus.level === "medium") {
            dynamicSummary += ` A mild fatigue trend (${burnoutStatus.trend > 0 ? "+" : ""}${burnoutStatus.trend} ms) was detected. Keep your breaks consistent and protect your sleep.`;
          } else {
            dynamicSummary += ` Your recovery balance looks strong and stable. You can safely maintain your current routine pace.`;
          }
        } else {
          dynamicSummary += ` ${Math.max(0, 3 - hrvDays.length)} more day(s) of HRV data are needed for the full 3-day burnout analysis.`;
        }
      }
    }

        // 2. jsPDF'i dinamik yükle ve doğrudan gerçek PDF olarak oluştur (ekran görüntüsü almaz, asla boş çıkmaz)
    const loadJsPdf = (): Promise<any> =>
      new Promise((resolve, reject) => {
        if ((window as any).jspdf?.jsPDF) return resolve((window as any).jspdf.jsPDF);
        const script = document.createElement("script");
        script.src = "https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js";
        script.onload = () => resolve((window as any).jspdf.jsPDF);
        script.onerror = reject;
        document.head.appendChild(script);
      });

    // Türkçe karakterler jsPDF'in varsayılan fontunda bozulmasın diye güvenli metin çevirici
    const safeText = (text: string) =>
      text
        .replace(/ğ/g, "g").replace(/Ğ/g, "G")
        .replace(/ü/g, "u").replace(/Ü/g, "U")
        .replace(/ş/g, "s").replace(/Ş/g, "S")
        .replace(/ı/g, "i").replace(/İ/g, "I")
        .replace(/ö/g, "o").replace(/Ö/g, "O")
        .replace(/ç/g, "c").replace(/Ç/g, "C");

        try {
      const jsPDF = await loadJsPdf();
      const doc = new jsPDF({ unit: "mm", format: "a4" });
      let y = 20;

      // Başlık
      doc.setFontSize(18);
      doc.setTextColor(8, 145, 178);
      doc.text(
        safeText(isTr ? "Akeon - HRV & Saglik Raporu" : "Akeon - HRV & Health Report"),
        14,
        y
      );
      y += 8;

      doc.setFontSize(10);
      doc.setTextColor(71, 85, 105);
      doc.text(
        safeText(
          `${isTr ? "Kullanici" : "User"}: ${userName} (${userEmail})  |  ${isTr ? "Tarih" : "Date"}: ${new Date().toLocaleDateString(isTr ? "tr-TR" : "en-US")}`
        ),
        14,
        y
      );
      y += 12;

      // 3 Günlük Tükenmişlik Durumu
      doc.setFillColor(248, 250, 252);
      doc.setDrawColor(226, 232, 240);
      doc.rect(14, y - 5, 182, 12, "FD");
      doc.setFontSize(11);
      doc.setTextColor(15, 23, 42);
      const burnoutText = burnoutStatus.ready
        ? isTr
          ? `3 Gunluk Tukenmislik Durumu: ${burnoutStatus.level.toUpperCase()} (Ort. RR: ${burnoutStatus.avgHrv} ms, Degisim: ${burnoutStatus.trend} ms)`
          : `3-Day Burnout Status: ${burnoutStatus.level.toUpperCase()} (Avg RR: ${burnoutStatus.avgHrv} ms, Trend: ${burnoutStatus.trend} ms)`
        : isTr
        ? "3 Gunluk Tukenmislik Durumu: Kalibrasyon suruyor (en az 3 gunluk veri gerekli)"
        : "3-Day Burnout Status: Calibrating (at least 3 days of data required)";
      doc.text(safeText(burnoutText), 18, y + 3);
      y += 18;

      // Tablo Başlıkları
      doc.setFillColor(241, 245, 249);
      doc.rect(14, y - 5, 182, 9, "F");
      doc.setFontSize(10);
      doc.setTextColor(15, 23, 42);
      doc.text(isTr ? "Tarih" : "Date", 16, y + 1);
      doc.text(isTr ? "Ort. Nabiz" : "Avg. Heart Rate", 80, y + 1);
      doc.text(isTr ? "Ort. RR-Araligi (HRV)" : "Avg. RR-Interval (HRV)", 115, y + 1);
      doc.text(isTr ? "Olcum Sayisi" : "Readings", 165, y + 1);
      y += 10;

      // Tablo Satırları
      if (hrvHistory.length === 0) {
        doc.setTextColor(100, 116, 139);
        doc.text(
          safeText(isTr ? "Henuz kayitli HRV verisi yok." : "No HRV data recorded yet."),
          16,
          y
        );
        y += 10;
      } else {
        doc.setTextColor(30, 41, 59);
        hrvHistory.forEach((d) => {
          doc.text(safeText(`${d.date} (${d.label})`), 16, y);
          doc.text(`${d.bpm} bpm`, 80, y);
          doc.text(d.hrvMs ? `${d.hrvMs} ms` : "--", 115, y);
          doc.text(String(d.count), 165, y);
          y += 8;
        });
      }

      y += 8;

      // Dinamik Özet Kutusu
      doc.setFontSize(11);
      doc.setTextColor(14, 116, 144);
      doc.text(
        safeText(isTr ? "Rapor Ozeti & Degerlendirme" : "Report Summary & Evaluation"),
        14,
        y
      );
      y += 7;

      doc.setFontSize(10);
      doc.setTextColor(30, 41, 59);
      const summaryLines = doc.splitTextToSize(safeText(dynamicSummary), 180);
      doc.text(summaryLines, 14, y);

      const filePrefix = isTr ? "Akeon-HRV-Raporu" : "Akeon-HRV-Report";
      doc.save(`${filePrefix}-${new Date().toISOString().slice(0, 10)}.pdf`);
    } catch (err) {
      console.error("PDF olusturma hatasi:", err);
      alert(isTr ? "PDF olusturulamadi, lutfen tekrar deneyin." : "Could not generate PDF, please try again.");
    }

  };




  useEffect(() => {
    const applyUserData = (user: any) => {
      if (user.user_metadata?.onboarding_completed === false) {
        router.replace(`/${locale}/onboarding`);
        return;
      }

      const fullName = (user.user_metadata?.full_name || "Kullanıcı").slice(0, 35);
      setUserName(fullName);
      setUserEmail(user.email || "demo@example.com");
      setUserPlan(user.user_metadata?.plan || "free");
      setUserGoal(user.user_metadata?.onboarding_goal || "");
      setUserAvatar(user.user_metadata?.avatar_url || user.user_metadata?.picture || "");

      if (user.user_metadata?.settings) {
        const s = user.user_metadata.settings;
        if (typeof s.healthSync === "boolean") setHealthSync(s.healthSync);
        if (typeof s.autoFocusSync === "boolean") setAutoFocusSync(s.autoFocusSync);
        if (typeof s.aiVoiceBriefing === "boolean") setAiVoiceBriefing(s.aiVoiceBriefing);
        if (s.sleepTarget) setSleepTarget(s.sleepTarget);
        if (s.caffeineBuffer) setCaffeineBuffer(s.caffeineBuffer);
        if (s.timezone) setTimezone(s.timezone);
        if (s.wearableDevice) setWearableDevice(s.wearableDevice);
        if (typeof window !== "undefined") {
          localStorage.setItem("omni_user_settings", JSON.stringify(s));
        }
      }

      if (user.user_metadata?.synced_habits) {
        setHabits(user.user_metadata.synced_habits);
      } else {
        const savedHabits = localStorage.getItem("omni_habits_dashboard");
        if (savedHabits) setHabits(JSON.parse(savedHabits));
      }
    };

            const loadInitialUser = async () => {
      setLoading(true);
      const { data: { user }, error } = await supabase.auth.getUser();

      if (error || !user) {
        router.replace(`/${locale}`);
        return;
      }

      applyUserData(user);

      if (typeof window !== "undefined" && window.location.hash) {
        window.history.replaceState(null, "", window.location.pathname + window.location.search);
      }

      setIsHabitsLoaded(true);
      setLoading(false);
    };



    loadInitialUser();

    const { data: authListener } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!session?.user) {
        router.replace(`/${locale}`);
        return;
      }
      applyUserData(session.user);
      setLoading(false);
    });

    return () => {
      authListener?.subscription.unsubscribe();
    };
  }, [locale, router]);

  const syncHabitsToCloud = async (updatedHabits: any[]) => {
    setHabits(updatedHabits);
    if (typeof window !== "undefined") {
      localStorage.setItem("omni_habits_dashboard", JSON.stringify(updatedHabits));
    }
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        await supabase.auth.updateUser({
          data: { synced_habits: updatedHabits }
        });
      }
    } catch (err) {
      console.error("Cloud sync hatası:", err);
    }
  };

  const evaluateFocusLevelWithAI = async (dayHabits: any[]) => {
    if (dayHabits.length < 4) {
      setAiEvaluatedFocus(null);
      return;
    }

    setIsAiEvaluating(true);
    const apiKey = process.env.NEXT_PUBLIC_GEMINI_API_KEY;

    if (apiKey) {
      try {
        console.log("🚀 [Akeon AI Debug] Gemini Odak Analizi İsteği Gönderiliyor...");
        const habitDescriptions = dayHabits.map(h => `${h.title} (Beyin Yükü: ${h.level}/5, Saat: ${h.suggestedTime})`).join(", ");
        const prompt = `
Sen Akeon uygulamasının nöro-bilişsel AI analizörüsün.
Kullanıcının bugünkü görev listesi ve yoğunluğu: [${habitDescriptions}].
Günün görev çeşitliliğini, ders/iş yükünü, dinlenme aralıklarını ve zorluk derecelerini dikkate alarak kullanıcının bugünkü "Zihinsel Odak Seviyesini" (1 ile 5 arasında tam sayı) belirle.
SADECE RAKAM YAZ (Örn: 4). Başka hiçbir kelime veya açıklama yazma.
        `;

        const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key=${apiKey}`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] })
        });

        if (!res.ok) {
          console.warn(`⚠️ [Akeon AI Debug] Gemini Odak Analizi API isteği başarısız oldu (Status: ${res.status}). Fallback hesaplaması devreye giriyor.`);
        } else {
          const data = await res.json();
          console.log("🟢 [Akeon AI Debug] Gemini Odak Yanıtı:", data);

          const scoreStr = data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
          const parsed = parseInt(scoreStr, 10);
          if (!isNaN(parsed) && parsed >= 1 && parsed <= 5) {
            setAiEvaluatedFocus(parsed);
            setIsAiEvaluating(false);
            return;
          }
        }
      } catch (err) {
        console.error("❌ [Akeon AI Debug] AI Odak Analiz hatası:", err);
      }
    }

    const totalLevel = dayHabits.reduce((acc, curr) => acc + (curr.level || 3), 0);
    const avg = Math.min(5, Math.max(1, Math.round(totalLevel / dayHabits.length)));
    setAiEvaluatedFocus(avg);
    setIsAiEvaluating(false);
  };

  useEffect(() => {
    if (isHabitsLoaded) {
      evaluateFocusLevelWithAI(currentDayHabits);
    }
  }, [selectedDay, habits, isHabitsLoaded]);

     const generateRealtimeTip = async (level: number | null) => {
    if (!level) return;
    setIsTipLoading(true);
    setRealtimeAiTip("");
    const apiKey = process.env.NEXT_PUBLIC_GEMINI_API_KEY;

    if (apiKey) {
      try {
        console.log("🚀 [Akeon AI Debug] Gemini Canlı Tip İsteği Gönderiliyor...");
        const prompt = `Kullanıcının AI tarafından analiz edilmiş anlık zihinsel odak seviyesi: ${level}/5. Bu seviyedeki bir öğrenci/çalışan için tam şu an uygulanabilecek 1-2 cümlelik kişiselleştirilmiş, eyleme geçirici, özgün bir AI ritim ve odak tavsiyesi üret. Sadece tavsiye metnini yaz.`;

        const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key=${apiKey}`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }],
            generationConfig: {
              maxOutputTokens: 512,
              temperature: 0.7,
            },
          }),
        });

        if (!res.ok) {
          console.warn(`⚠️ [Akeon AI Debug] Gemini Tip API isteği başarısız oldu (Status: ${res.status}). Fallback devreye giriyor.`);
        } else {
          const data = await res.json();
          console.log("🟢 [Akeon AI Debug] Gemini Tip Yanıtı:", data);

          const text = data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
          // Yarıda kesilmiş ("Zih", "Şu an zir" gibi) kısa yanıtları filtrele
          if (text && text.length > 20) {
            setRealtimeAiTip(text);
            setIsTipLoading(false);
            return;
          }
        }
      } catch (err) {
        console.error("❌ [Akeon AI Debug] AI Tip alma hatası:", err);
      }
    }

    const fallbackTips: Record<number, string> = {
      1: isTr ? "Anlık Analiz: Zihinsel enerjin bugün düşük seviyede. Hafif yürüyüş ve kitap okuma gibi düşük beyin yükü gerektiren rutinlere odaklan." : "AI Tip: Mental energy is low today. Focus on light activities like 15-minute walks or light reading.",
      2: isTr ? "Anlık Analiz: Hafif-orta zihinsel moddasın. Bugün rutin tekrar dersleri ve kelime ezberleri için harika bir gün." : "AI Tip: Light-moderate focus state. Ideal for vocabulary reviews and routine revision.",
      3: isTr ? "Anlık Analiz: Dengeli odak seviyesindesin. Pomodoro tekniği ile 1.5 saatlik verimli ders veya proje oturumunu kolayca tamamlayabilirsin." : "AI Tip: Balanced focus state. Use Pomodoro to comfortably complete study blocks.",
      4: isTr ? "Anlık Analiz: Yüksek zihinsel performans modundasın! Beyin karmaşık mantık yürütmeye ve ağır problem çözmeye hazır." : "AI Tip: High cognitive performance! Your brain is primed for complex logic and problem solving.",
      5: isTr ? "Anlık Analiz: MAKSİMUM DERİN ODAK! Bildirimleri kapat, DND moduna geç ve en az 2 saatlik kesintisiz deneme sınavı seansı başlat." : "AI Tip: PEAK FLOW STATE! Enable DND mode and initiate an uninterrupted deep study block."
    };
    setRealtimeAiTip(fallbackTips[level] || fallbackTips[3]);
    setIsTipLoading(false);
  };

  useEffect(() => {
    if (aiEvaluatedFocus) {
      generateRealtimeTip(aiEvaluatedFocus);
    }
  }, [aiEvaluatedFocus]);

  // Gerçek Social Party (Supabase) state'leri
  const [currentRoom, setCurrentRoom] = useState<any | null>(null);
  const [roomMembers, setRoomMembers] = useState<any[]>([]);
  const [roomNameInput, setRoomNameInput] = useState<string>("");
  const [inviteCodeInput, setInviteCodeInput] = useState<string>("");
  const [myStatusInput, setMyStatusInput] = useState<string>(isTr ? "Derin Odakta" : "Deep Focus");
  const [roomLoading, setRoomLoading] = useState<boolean>(false);
  const [roomError, setRoomError] = useState<string>("");

  const generateInviteCode = () =>
    Math.random().toString(36).substring(2, 8).toUpperCase();

  const fetchUserRoom = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      const { data: memberships } = await supabase
        .from("room_members")
        .select("room_id")
        .eq("user_id", user.id)
        .limit(1);

      if (memberships && memberships.length > 0) {
        const roomId = memberships[0].room_id;
        const { data: room } = await supabase
          .from("focus_rooms")
          .select("*")
          .eq("id", roomId)
          .single();

        if (room) {
          setCurrentRoom(room);
          const { data: members } = await supabase
            .from("room_members")
            .select("*")
            .eq("room_id", roomId)
            .order("updated_at", { ascending: false });
          setRoomMembers(members || []);
        }
      } else {
        setCurrentRoom(null);
        setRoomMembers([]);
      }
    } catch (err) {
      console.error("Oda yükleme hatası:", err);
    }
  };

  useEffect(() => {
    if (activeTab === "group" && userPlan === "plus") {
      fetchUserRoom();
    }
  }, [activeTab, userPlan]);

  const handleCreateRoom = async (e: React.FormEvent) => {
    e.preventDefault();
    setRoomError("");
    const cleanName = roomNameInput.trim();
    if (!cleanName) {
      setRoomError(isTr ? "Lütfen bir oda adı girin." : "Please enter a room name.");
      return;
    }

    setRoomLoading(true);
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error("Not authenticated");

      const inviteCode = generateInviteCode();
      const { data: room, error: roomErr } = await supabase
        .from("focus_rooms")
        .insert({ name: cleanName, invite_code: inviteCode, created_by: user.id })
        .select()
        .single();

      if (roomErr) throw roomErr;

      await supabase.from("room_members").insert({
        room_id: room.id,
        user_id: user.id,
        display_name: userName,
        status: myStatusInput || (isTr ? "Odakta" : "Focusing"),
        focus_level: aiEvaluatedFocus ? `Sev. ${aiEvaluatedFocus}` : "Sev. 3",
        hrv: btLiveBpm ? `${btLiveBpm} bpm` : "--",
      });

      setRoomNameInput("");
      await fetchUserRoom();
    } catch (err: any) {
      console.error(err);
      setRoomError(isTr ? "Oda oluşturulamadı." : "Could not create room.");
    } finally {
      setRoomLoading(false);
    }
  };

  const handleJoinRoom = async (e: React.FormEvent) => {
    e.preventDefault();
    setRoomError("");
    const code = inviteCodeInput.trim().toUpperCase();
    if (!code) {
      setRoomError(isTr ? "Lütfen davet kodunu girin." : "Please enter an invite code.");
      return;
    }

    setRoomLoading(true);
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error("Not authenticated");

      const { data: room, error: roomErr } = await supabase
        .from("focus_rooms")
        .select("*")
        .eq("invite_code", code)
        .single();

      if (roomErr || !room) {
        setRoomError(isTr ? "Bu davet koduyla bir oda bulunamadı." : "No room found with this invite code.");
        return;
      }

      const { count } = await supabase
        .from("room_members")
        .select("*", { count: "exact", head: true })
        .eq("room_id", room.id);

      if ((count || 0) >= 10) {
        setRoomError(isTr ? "Bu oda maksimum 10 kişilik kapasiteye ulaştı." : "This room has reached the 10-person limit.");
        return;
      }

      await supabase.from("room_members").upsert(
        {
          room_id: room.id,
          user_id: user.id,
          display_name: userName,
          status: myStatusInput || (isTr ? "Odakta" : "Focusing"),
          focus_level: aiEvaluatedFocus ? `Sev. ${aiEvaluatedFocus}` : "Sev. 3",
          hrv: btLiveBpm ? `${btLiveBpm} bpm` : "--",
          updated_at: new Date().toISOString(),
        },
        { onConflict: "room_id,user_id" }
      );

      setInviteCodeInput("");
      await fetchUserRoom();
    } catch (err) {
      console.error(err);
      setRoomError(isTr ? "Odaya katılınamadı." : "Could not join room.");
    } finally {
      setRoomLoading(false);
    }
  };

  const handleUpdateMyStatus = async () => {
    if (!currentRoom) return;
    setRoomLoading(true);
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      await supabase
        .from("room_members")
        .update({
          status: myStatusInput.trim() || (isTr ? "Odakta" : "Focusing"),
          focus_level: aiEvaluatedFocus ? `Sev. ${aiEvaluatedFocus}` : "Sev. 3",
          hrv: btLiveBpm ? `${btLiveBpm} bpm` : "--",
          updated_at: new Date().toISOString(),
        })
        .eq("room_id", currentRoom.id)
        .eq("user_id", user.id);

      await fetchUserRoom();
    } catch (err) {
      console.error(err);
    } finally {
      setRoomLoading(false);
    }
  };

  const handleLeaveRoom = async () => {
    if (!currentRoom) return;
    setRoomLoading(true);
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      await supabase
        .from("room_members")
        .delete()
        .eq("room_id", currentRoom.id)
        .eq("user_id", user.id);

      setCurrentRoom(null);
      setRoomMembers([]);
    } catch (err) {
      console.error(err);
    } finally {
      setRoomLoading(false);
    }
  };

  const handleAvatarChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = async () => {
        const base64String = reader.result as string;
        setUserAvatar(base64String);
        if (typeof window !== "undefined") {
          localStorage.setItem("omni_user_avatar", base64String);
        }
        try {
          await supabase.auth.updateUser({
            data: { avatar_url: base64String }
          });
          setUpdateMsg(isTr ? "Profil fotoğrafı güncellendi!" : "Profile picture updated!");
          setTimeout(() => setUpdateMsg(""), 3000);
        } catch (err) {
          console.error("Avatar kaydetme hatası:", err);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleChangePlan = async (targetPlan: "free" | "pro" | "plus") => {
    if (targetPlan === "free") {
      try {
        await supabase.auth.updateUser({
          data: { plan: "free" },
        });
        setUserPlan("free");
        localStorage.setItem("omni_user_plan", "free");
        setShowUpgradeModal(false);
        setShowDowngradeModal(false);
        setUpdateMsg(isTr ? "Planınız FREE olarak güncellendi!" : "Plan updated to FREE!");
      } catch (e) {
        console.error("Plan güncelleme hatası:", e);
      }
      return;
    }

    try {
      const { data: { user } } = await supabase.auth.getUser();
      const Paddle = (window as any).Paddle;

      if (!Paddle) {
        alert(
          isTr
            ? "Ödeme sistemi yükleniyor, lütfen 2 saniye sonra tekrar deneyin."
            : "Payment system is loading, please try again in 2 seconds."
        );
        return;
      }

      let priceId = "";
      if (targetPlan === "plus") {
        priceId = isAnnual
          ? process.env.NEXT_PUBLIC_PADDLE_PLUS_ANNUAL_PRICE_ID || ""
          : process.env.NEXT_PUBLIC_PADDLE_PLUS_MONTHLY_PRICE_ID || "";
      } else if (targetPlan === "pro") {
        priceId = isAnnual
          ? process.env.NEXT_PUBLIC_PADDLE_PRO_ANNUAL_PRICE_ID || ""
          : process.env.NEXT_PUBLIC_PADDLE_PRO_MONTHLY_PRICE_ID || "";
      }

      if (!priceId) {
        alert(
          isTr
            ? "Fiyat ID bulunamadı! Lütfen Vercel ortam değişkenlerini kontrol edin."
            : "Price ID not found! Please check your Vercel environment variables."
        );
        return;
      }

      Paddle.Checkout.open({
        items: [{ priceId, quantity: 1 }],
        customer: user?.email ? { email: user.email } : undefined,
        customData: user?.id ? { user_id: user.id, plan: targetPlan } : undefined,
        settings: {
          theme: "dark",
          locale: isTr ? "tr" : "en",
        },
      });
    } catch (error) {
      console.error("Paddle checkout hatası:", error);
    }
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    localStorage.removeItem("omni_user_name");
    localStorage.removeItem("omni_user_email");
    localStorage.removeItem("omni_user_avatar");
    localStorage.removeItem("omni_user_plan");
    router.push(`/${locale}`);
  };

  const toggleHabit = (id: number) => {
    const updated = habits.map((h) => (h.id === id ? { ...h, completed: !h.completed } : h));
    syncHabitsToCloud(updated);
  };

  const deleteHabit = (id: number) => {
    const updated = habits.filter((h) => h.id !== id);
    syncHabitsToCloud(updated);
  };

  const openEditModal = (habit: any) => {
    setEditingHabit(habit);
    setEditTitle(habit.title);
    
    const match = habit.suggestedTime.match(/(\d\d:\d\d)\s*-\s*(\d\d:\d\d)/);
    if (match) {
      setEditStart(match[1]);
      setEditEnd(match[2]);
    } else {
      setEditStart("08:00");
      setEditEnd("09:00");
    }
  };

  const handleSaveEdit = () => {
    if (!editingHabit) return;
    const cleanTime = `${editStart} - ${editEnd}`;
    const updated = habits.map((h) =>
      h.id === editingHabit.id ? { ...h, title: editTitle.slice(0, 50), suggestedTime: cleanTime } : h
    );
    syncHabitsToCloud(updated);
    setEditingHabit(null);
  };

  const checkTimeOverlap = (testStartMin: number, testEndMin: number, dayRoutines: any[], excludeId?: number) => {
    let tStart = testStartMin;
    let tEnd = testEndMin;
    if (tStart >= tEnd) tEnd += 1440;

    return dayRoutines.some((h) => {
      if (excludeId && h.id === excludeId) return false;
      const formattedSlot = h.suggestedTime.replace(/\./g, ":");
      const match = formattedSlot.match(/(\d\d:\d\d)\s*-\s*(\d\d:\d\d)/);
      if (!match) return false;

      let hStart = parseMin(match[1]);
      let hEnd = parseMin(match[2]);

      if (hStart >= hEnd) hEnd += 1440;

      return Math.max(tStart, hStart) < Math.min(tEnd, hEnd);
    });
  };


  const parseDurationInMinutes = (title: string): number | null => {
    const tLower = title.toLowerCase();
    
    const hourMatch = tLower.match(/(\d+(?:[\.,]\d+)?)\s*(?:saat|st|hours|h)/);
    if (hourMatch) {
      const val = parseFloat(hourMatch[1].replace(",", "."));
      if (!isNaN(val)) return Math.round(val * 60);
    }
    
    const minMatch = tLower.match(/(\d+)\s*(?:dk|dakika|min|mins|minute|minutes)/);
    if (minMatch) {
      const val = parseInt(minMatch[1], 10);
      if (!isNaN(val)) return val;
    }

    return null;
  };

  const findAvailableSlot = (durationMin: number, isSleep: boolean) => {
    let startMin = isSleep ? 22.5 * 60 : 9 * 60;

    while (checkTimeOverlap(startMin, startMin + durationMin, currentDayHabits) && startMin < 36 * 60) {
      startMin += 30;
    }

    const startStr = formatTimeMinutes(startMin);
    const endStr = formatTimeMinutes(startMin + durationMin);
    return `${startStr} - ${endStr}`;
  };

  const handleAddHabitAl = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanTitle = newHabitTitle.trim().slice(0, 50);
    if (!cleanTitle) return;

    const maxAllowed = getPlanLimit(userPlan);
    if (currentDayHabits.length >= maxAllowed) {
      alert(
        isTr
          ? `${selectedDay} günü için ${userPlan.toUpperCase()} planında en fazla ${maxAllowed} adet rutin ekleyebilirsiniz.`
          : `Maximum ${maxAllowed} routines allowed per day for ${userPlan.toUpperCase()} plan.`
      );
      setShowUpgradeModal(true);
      return;
    }

    setAiScheduling(true);

    const detectedDuration = parseDurationInMinutes(cleanTitle);
    const lowerTitle = cleanTitle.toLowerCase();
    const isSleepTask = /(uyku|uyu|yatak|sleep|yatış)/i.test(lowerTitle);
    const isSportsTask = /(yürüyüş|yürüyuş|yuru|koşu|spor|fitness|gym|idman|kardiyo|cardio|squat|antrenman)/i.test(lowerTitle);
    const isHardStudyTask = /(deneme|fizik|matematik|geometri|kimya|biyoloji|sınav|sinav|test|zor)/i.test(lowerTitle);

    let inferredCategory = isSleepTask ? "Sağlık" : isSportsTask ? "Spor" : "Verimlilik";
    let inferredLevel = isSleepTask ? 1 : isSportsTask ? 1 : isHardStudyTask ? 5 : 3;

    let finalTimeSlot = "";
    let generatedTaskTip = "";

    try {
      console.log("🚀 [Akeon AI Debug] Gemini Planlama İsteği Gönderiliyor. Görev:", cleanTitle);

      const result: any = await generateGeminiPlan(cleanTitle, userPlan);

      if (!result?.success) {
        console.warn("⚡ [Akeon AI Debug] Gemini Planlama hatası:", result?.error);
      } else if (result?.data) {
        console.log("🟢 [Akeon AI Debug] Gemini Planlama Yanıtı:", result.data);

        if (result.data.timeSlot) {
          finalTimeSlot = result.data.timeSlot.replace(/\./g, ":");
        }
        if (result.data.effortLevel) {
          const lvlMatch = result.data.effortLevel.match(/\d+/);
          if (lvlMatch) inferredLevel = Number(lvlMatch[0]);
        }
        if (result.data.taskTip) {
          generatedTaskTip = result.data.taskTip;
        }
      }
    } catch (err) {
      console.error("❌ [Akeon AI Debug] AI Akıllı Analiz hatası:", err);
    } finally {
      if (!finalTimeSlot) {
        const durationMinutes = detectedDuration || (isSleepTask ? 480 : 60);
        finalTimeSlot = findAvailableSlot(durationMinutes, isSleepTask);
      }

      const newHabitObj = {
        id: Date.now(),
        day: selectedDay,
        title: cleanTitle,
        category: inferredCategory,
        level: inferredLevel,
        suggestedTime: finalTimeSlot,
        taskTip: generatedTaskTip,
        completed: false,
        isManual: false,
      };

      syncHabitsToCloud([...habits, newHabitObj]);
      setNewHabitTitle("");
      setAiScheduling(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center">
        <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-cyan-500"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col md:flex-row font-sans relative">
      <button
        type="button"
        onClick={() => setIsNavOpen(!isNavOpen)}
        className="md:hidden fixed top-4 left-4 z-50 p-3 bg-slate-900/90 hover:bg-slate-800 border border-slate-700/80 text-cyan-400 rounded-xl shadow-2xl backdrop-blur-md transition-all flex items-center justify-center cursor-pointer group"
        title="Sekme Menüsü"
      >
        {isNavOpen ? (
          <span className="text-xl font-black">✕</span>
        ) : (
          <div className="space-y-1.5">
            <span className="block w-6 h-0.5 bg-cyan-400 transition-transform group-hover:scale-110"></span>
            <span className="block w-6 h-0.5 bg-cyan-400 transition-transform group-hover:scale-110"></span>
            <span className="block w-6 h-0.5 bg-cyan-400 transition-transform group-hover:scale-110"></span>
          </div>
        )}
      </button>

      {isNavOpen && (
        <div 
          onClick={() => setIsNavOpen(false)}
          className="fixed inset-0 bg-black/70 backdrop-blur-sm z-40 md:hidden transition-opacity"
        />
      )}

      <aside className={`fixed md:sticky top-0 left-0 h-screen w-72 bg-slate-900/95 border-r border-slate-800/80 p-6 flex flex-col justify-between shrink-0 z-40 transition-transform duration-300 ease-in-out backdrop-blur-xl ${isNavOpen ? "translate-x-0 shadow-2xl" : "-translate-x-full md:translate-x-0"}`}>
        <div>
          <div className="mb-8 flex items-center justify-between pt-2 md:pt-0">
            <div>
              <h1 className="text-2xl font-black tracking-tight bg-gradient-to-r from-cyan-400 via-blue-500 to-indigo-500 bg-clip-text text-transparent">
                Akeon
              </h1>
              <p className="text-[11px] text-slate-400 font-medium mt-1">
                {isTr ? "Kişisel Ritim & AI Disiplin" : "Personal Rhythm & AI Focus"}
              </p>
            </div>
            <button
              onClick={() => router.push(`/${isTr ? "en" : "tr"}/dashboard`)}
              className="px-2 py-1 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-[10px] font-bold text-cyan-400 rounded-md transition shadow cursor-pointer"
            >
              {isTr ? "EN" : "TR"}
            </button>
          </div>

          <nav className="space-y-2">
            <button
              onClick={() => { setActiveTab("overview"); setIsNavOpen(false); }}
              className={`w-full text-left px-4 py-3 rounded-xl text-xs font-semibold transition flex items-center gap-3 ${activeTab === "overview" ? "bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 shadow-lg shadow-cyan-500/5" : "text-slate-400 hover:bg-slate-800/50 hover:text-slate-200"}`}
            >
              <span>📊</span> {t.overview}
            </button>
            <button
              onClick={() => { setActiveTab("habits"); setIsNavOpen(false); }}
              className={`w-full text-left px-4 py-3 rounded-xl text-xs font-semibold transition flex items-center gap-3 ${activeTab === "habits" ? "bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 shadow-lg shadow-cyan-500/5" : "text-slate-400 hover:bg-slate-800/50 hover:text-slate-200"}`}
            >
              <span>⚡</span> {t.habits}
            </button>
            <button
              onClick={() => { setActiveTab("analytics"); setIsNavOpen(false); }}
              className={`w-full text-left px-4 py-3 rounded-xl text-xs font-semibold transition flex items-center gap-3 ${activeTab === "analytics" ? "bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 shadow-lg shadow-cyan-500/5" : "text-slate-400 hover:bg-slate-800/50 hover:text-slate-200"}`}
            >
              <span>📈</span> {t.analytics}
            </button>
            <button
              onClick={() => { setActiveTab("group"); setIsNavOpen(false); }}
              className={`w-full text-left px-4 py-3 rounded-xl text-xs font-semibold transition flex items-center gap-3 ${activeTab === "group" ? "bg-amber-500/10 text-amber-400 border border-amber-500/30 shadow-lg shadow-amber-500/5" : "text-slate-400 hover:bg-slate-800/50 hover:text-slate-200"}`}
            >
              <span>👥</span> {t.group}
            </button>
            <button
              onClick={() => { setActiveTab("settings"); setIsNavOpen(false); }}
              className={`w-full text-left px-4 py-3 rounded-xl text-xs font-semibold transition flex items-center gap-3 ${activeTab === "settings" ? "bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 shadow-lg shadow-cyan-500/5" : "text-slate-400 hover:bg-slate-800/50 hover:text-slate-200"}`}
            >
              <span>⚙️</span> {t.settings}
            </button>
          </nav>
        </div>

        <div className="pt-6 border-t border-slate-800/80">
          <div className="flex items-center gap-3 mb-3">
            <label className="relative cursor-pointer group" title="Profil Fotoğrafını Değiştir">
              <input type="file" accept="image/*" onChange={handleAvatarChange} className="hidden" />
              {userAvatar ? (
                <img src={userAvatar} alt="Profile" className="w-9 h-9 rounded-full object-cover border-2 border-cyan-500 shadow-md group-hover:opacity-80 transition" />
              ) : (
                <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center font-bold text-white text-xs shadow-md group-hover:opacity-80 transition">
                  {userName.charAt(0).toUpperCase()}
                </div>
              )}
              <span className="absolute bottom-0 right-0 w-3 h-3 bg-cyan-400 border-2 border-slate-900 rounded-full text-[8px] flex items-center justify-center text-slate-950 font-bold">+</span>
            </label>
            <div className="overflow-hidden">
              <div className="text-xs font-bold text-white truncate max-w-[150px]">{userName}</div>
              <div className="text-[10px] text-slate-400 truncate">{userEmail}</div>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="w-full py-2 bg-slate-950 hover:bg-red-500/10 hover:text-red-400 border border-slate-800 text-slate-400 rounded-xl text-xs font-semibold transition cursor-pointer"
          >
            {t.logOut}
          </button>
        </div>
      </aside>

      <main className="flex-1 p-6 md:p-10 pt-16 md:pt-10 overflow-y-auto space-y-8">
        <header className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-slate-800/80 gap-4">
          <div>
            <h2 className="text-2xl font-bold text-white tracking-tight">
              {activeTab === "overview" && t.overview}
              {activeTab === "habits" && t.habits}
              {activeTab === "analytics" && t.analytics}
              {activeTab === "group" && t.group}
              {activeTab === "settings" && t.settings}
            </h2>
            <p className="text-xs text-slate-400 mt-1">
              {t.welcome} <span className="text-cyan-400 font-semibold truncate max-w-[120px] inline-block align-bottom">{userName}</span>, {t.subTitle}
            </p>
            
            {currentDateTime && (
              <div className="inline-flex items-center gap-2 px-3 py-1 mt-2 bg-slate-900/90 border border-cyan-500/30 rounded-xl shadow-lg shadow-cyan-500/5">
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping shrink-0" />
                <span className="text-[11px] font-mono font-bold text-cyan-300 tracking-wider">
                  ⏱️ {currentDateTime}
                </span>
              </div>
            )}
          </div>

          <button
            onClick={() => setShowUpgradeModal(true)}
            className="cursor-pointer hover:opacity-90 transition text-left shrink-0 self-start sm:self-auto"
          >
            {userPlan === "plus" ? (
              <span className="px-4 py-2 bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-bold text-xs rounded-xl shadow-lg shadow-purple-500/20 flex items-center gap-1.5 border border-purple-400/30">
                ✨ Plus Member
              </span>
            ) : userPlan === "pro" ? (
              <span className="px-4 py-2 bg-cyan-500/10 border border-cyan-500/40 text-cyan-400 font-bold text-xs rounded-xl shadow-lg shadow-cyan-500/10 flex items-center gap-1.5">
                ⚡ Pro Member
              </span>
            ) : (
              <span className="px-4 py-2 bg-slate-800 border border-slate-700 text-slate-300 font-bold text-xs rounded-xl flex items-center gap-1 hover:border-slate-600">
                🌱 Basic ($0)
              </span>
            )}
          </button>
        </header>

        {activeTab === "overview" && (
          <div className="space-y-6">
            {userGoal && (
              <div className="p-5 bg-gradient-to-r from-cyan-950/40 via-slate-900 to-slate-900 border border-cyan-500/30 rounded-2xl flex items-center justify-between shadow-xl">
                <div>
                  <span className="text-[10px] text-cyan-400 uppercase font-black tracking-widest">
                    {isTr ? "Onboarding Hedefiniz" : "Onboarding Goal"}
                  </span>
                  <p className="text-base font-bold text-slate-100 mt-1">"{userGoal}"</p>
                </div>
                <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-2xl">
                  🎯
                </div>
              </div>
            )}
            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-5 bg-slate-900/80 border border-slate-800/80 rounded-2xl shadow-lg">
                <div className="flex justify-between items-center text-slate-400 text-xs font-medium">
                  <span>{t.completedRoutines} ({selectedDay})</span>
                  <span>✅</span>
                </div>
                <div className="text-2xl font-black text-cyan-400 mt-2">
                  {currentDayHabits.filter((h) => h.completed).length} / {currentDayHabits.length}
                </div>
              </div>

              <div className="p-5 bg-slate-900/80 border border-slate-800/80 rounded-2xl shadow-lg relative overflow-hidden">
                <div className="flex justify-between items-center text-slate-400 text-xs font-medium">
                  <span>HRV Score (3-day)</span>
                  <span>❤️</span>
                </div>
                {!btConnected && wearableDevice === "No wearable" ? (
                  <div className="mt-2 flex items-center gap-2 text-slate-500 text-xs font-bold italic">
                    🔒 Cihaz Bağlı Değil
                  </div>
                ) : (
                  <div className="mt-2 flex items-baseline gap-2">
                    <span className="text-2xl font-black text-purple-400">
                      {btConnected && btLiveBpm ? btLiveBpm : hrvScore} bpm
                    </span>
                    {btConnected && (
                      <span className="text-[10px] font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/30 px-2 py-0.5 rounded-full animate-pulse">
                        ● Canlı
                      </span>
                    )}
                  </div>
                )}
                {btConnected && btLiveHrv && (
                  <p className="text-[10px] text-slate-400 mt-1 font-mono">
                    RR-Interval: {btLiveHrv} ms
                  </p>
                )}
              </div>

              <div className="p-5 bg-slate-900/80 border border-slate-800/80 rounded-2xl shadow-lg">
                <div className="flex justify-between items-center text-slate-400 text-xs font-medium">
                  <span>{t.focusLevelText}</span>
                  <span>🧠</span>
                </div>
                {currentDayHabits.length < 4 ? (
                  <div className="mt-2 text-xs font-bold text-amber-400">
                    🔒 En az 4 görev girilmelidir ({currentDayHabits.length}/4)
                  </div>
                ) : isAiEvaluating ? (
                  <div className="mt-2 text-xs font-bold text-cyan-400 animate-pulse">
                    ⚡ AI Seviyeyi Hesaplıyor...
                  </div>
                ) : (
                  <div className="text-2xl font-black text-indigo-400 mt-2">
                    Sev. {aiEvaluatedFocus}/5
                  </div>
                )}
              </div>
            </div>

            <div className="p-6 bg-slate-900/80 border border-slate-800/80 rounded-2xl shadow-lg space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h3 className="text-base font-bold text-white flex items-center gap-2">
                    ⚡ Günlük Ritim & Rutin Özeti
                  </h3>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Gününüzün tamamlanma oranını ve zaman akışındaki rutinlerinizi minimalist kart yapısıyla takip edin.
                  </p>
                </div>
                <div className="text-xs font-bold text-cyan-400 bg-cyan-500/10 px-3 py-1.5 rounded-xl border border-cyan-500/20 self-start sm:self-auto">
                  {selectedDay} Limiti: {currentDayHabits.length}/{getPlanLimit(userPlan)}
                </div>
              </div>

              <div className="grid grid-cols-7 gap-1.5 bg-slate-950 p-1.5 rounded-xl border border-slate-800">
                {daysOfWeek.map((day) => (
                  <button
                    key={day.id}
                    onClick={() => setSelectedDay(day.id)}
                    className={`py-2 rounded-lg text-xs font-bold transition text-center cursor-pointer ${selectedDay === day.id ? "bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 shadow-md" : "text-slate-400 hover:bg-slate-900"}`}
                  >
                    <span className="block">{day.short}</span>
                  </button>
                ))}
              </div>

              <div className="p-4 bg-slate-950 border border-slate-800 rounded-xl space-y-3">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-slate-400 font-medium">Günün Tamamlanma Oranı ({selectedDay})</span>
                  <span className="font-bold text-cyan-400">
                    %{currentDayHabits.length > 0 ? Math.round((currentDayHabits.filter(h => h.completed).length / currentDayHabits.length) * 100) : 0}
                  </span>
                </div>
                
                <div className="w-full h-2.5 bg-slate-900 rounded-full overflow-hidden border border-slate-800">
                  <div 
                    className="h-full bg-gradient-to-r from-cyan-500 via-blue-500 to-emerald-400 transition-all duration-500"
                    style={{
                      width: `${currentDayHabits.length > 0 ? (currentDayHabits.filter(h => h.completed).length / currentDayHabits.length) * 100 : 0}%`
                    }}
                  />
                </div>

                <div className="flex flex-wrap gap-2 pt-1 text-[10px]">
                  <span className="px-2.5 py-1 bg-cyan-500/10 text-cyan-300 border border-cyan-500/20 rounded-md font-semibold">
                    Verimlilik: {currentDayHabits.filter(h => h.category === "Verimlilik").length} Görev
                  </span>
                  <span className="px-2.5 py-1 bg-emerald-500/10 text-emerald-300 border border-emerald-500/20 rounded-md font-semibold">
                    Spor: {currentDayHabits.filter(h => h.category === "Spor").length} Görev
                  </span>
                  <span className="px-2.5 py-1 bg-purple-500/10 text-purple-300 border border-purple-500/20 rounded-md font-semibold">
                    Sağlık: {currentDayHabits.filter(h => h.category === "Sağlık").length} Görev
                  </span>
                </div>
              </div>

              <div className="p-4 bg-slate-950 border border-slate-800 rounded-xl">
                <h4 className="text-xs font-bold text-slate-300 mb-3 flex items-center gap-1.5">
                  🕒 Akıllı Zaman Akışı ({selectedDay})
                </h4>

                {currentDayHabits.length === 0 ? (
                  <div className="text-center py-6 text-slate-500 text-xs italic">
                    Bu gün için planlanmış bir rutin bulunmuyor.
                  </div>
                ) : (
                  <div className="space-y-2.5">
                    {currentDayHabits
                      .slice()
                      .sort((a, b) => (a.suggestedTime || "").localeCompare(b.suggestedTime || ""))
                      .map((habit) => (
                        <div 
                          key={habit.id} 
                          className={`p-3 rounded-lg border flex flex-col gap-2 text-xs transition ${habit.completed ? "bg-slate-900/40 border-slate-800 opacity-60" : "bg-slate-900/90 border-slate-800"}`}
                        >
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3 min-w-0">
                              <span className="font-mono font-bold text-amber-400 text-[11px] bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20 shrink-0">
                                {habit.suggestedTime}
                              </span>
                              <span className={`font-semibold truncate ${habit.completed ? "line-through text-slate-500" : "text-slate-200"}`}>
                                {habit.isManual && <span className="text-amber-400 mr-1">[Sabit]</span>}
                                {habit.title}
                              </span>
                            </div>
                            <span className="text-[10px] font-bold text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded border border-cyan-500/20 shrink-0 ml-2">
                              Sev. {habit.level}
                            </span>
                          </div>

                          {habit.taskTip && (
                            <div className="p-2.5 rounded-lg bg-indigo-950/60 border border-indigo-500/30 flex items-start gap-2">
                              <span className="text-xs">💡</span>
                              <div>
                                <span className="text-[9px] font-bold text-indigo-400 uppercase tracking-wider block">
                                  AI Task-Tip
                                </span>
                                <p className="text-[11px] text-slate-300 mt-0.5 leading-snug">
                                  {habit.taskTip}
                                </p>
                              </div>
                            </div>
                          )}
                        </div>
                      ))}
                  </div>
                )}
              </div>
            </div>


            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 p-6 bg-slate-900/80 border border-slate-800/80 rounded-2xl shadow-lg">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-base font-bold text-white">
                    {isTr ? "Aktif Rutinleriniz" : "Your Active Routines"} ({selectedDay})
                  </h3>
                  <button onClick={() => setActiveTab("habits")} className="text-xs text-cyan-400 hover:underline font-semibold cursor-pointer">
                    {isTr ? "Tümünü Yönet →" : "Manage All →"}
                  </button>
                </div>
                
                {currentDayHabits.length === 0 ? (
                  <div className="text-center py-8 text-slate-500 text-xs border border-dashed border-slate-800 rounded-xl">
                    {isTr ? `${selectedDay} günü için eklenmiş rutin bulunmuyor.` : "No routines for this day."}
                  </div>
                ) : (
                  <div className="space-y-3">
                    {currentDayHabits.map((habit) => (
                      <div
                        key={habit.id}
                        className={`p-4 rounded-xl border transition flex flex-col gap-3 ${habit.completed ? "bg-slate-950/60 border-emerald-500/30 text-slate-400" : "bg-slate-950 border-slate-800 hover:border-slate-700 text-slate-200"}`}
                      >
                        <div className="flex items-center justify-between">
                          <div 
                            onClick={() => toggleHabit(habit.id)}
                            className="flex items-center gap-3 cursor-pointer flex-1 min-w-0"
                          >
                            <div className={`w-5 h-5 rounded-md flex items-center justify-center text-xs font-bold border shrink-0 ${habit.completed ? "bg-emerald-500 border-emerald-400 text-slate-950" : "border-slate-700 bg-slate-900 text-transparent"}`}>
                              ✓
                            </div>
                            <div className="min-w-0">
                              <div className={`text-xs font-semibold truncate flex items-center gap-1.5 ${habit.completed ? "line-through text-slate-500" : ""}`}>
                                {habit.isManual && <span className="text-amber-400 text-[10px] font-bold">[Sabit]</span>}
                                {habit.title}
                              </div>
                              <div className="flex flex-wrap gap-2 mt-1">
                                <span className="text-[10px] text-slate-400 bg-slate-900 px-2 py-0.5 rounded">
                                  {habit.category}
                                </span>
                                <span className="text-[10px] text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded border border-cyan-500/20 font-bold">
                                  Beyin Yükü: Sev. {habit.level}
                                </span>
                                <span className="text-[10px] text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded font-mono font-bold">
                                  Saat: {habit.suggestedTime}
                                </span>
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center gap-2 shrink-0 ml-2">
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                openEditModal(habit);
                              }}
                              title="Düzenle"
                              className="px-2.5 py-1 bg-slate-800 hover:bg-cyan-500/20 text-cyan-400 border border-slate-700 rounded-lg text-xs font-bold transition cursor-pointer"
                            >
                              ✏️ Düzenle
                            </button>
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                deleteHabit(habit.id);
                              }}
                              title="Rutini Sil"
                              className="text-slate-500 hover:text-red-400 p-1 rounded-lg hover:bg-red-500/10 transition cursor-pointer"
                            >
                              🗑️
                            </button>
                          </div>
                        </div>

                        {habit.taskTip && (
                          <div className="p-3 rounded-lg bg-indigo-950/60 border border-indigo-500/30 flex items-start gap-2.5">
                            <span className="text-sm">💡</span>
                            <div>
                              <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-wider block">
                                AI Task-Tip
                              </span>
                              <p className="text-xs text-slate-300 mt-0.5 leading-relaxed">
                                {habit.taskTip}
                              </p>
                            </div>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="space-y-6">
                <div className="p-6 bg-slate-900/80 border border-slate-800/80 rounded-2xl shadow-lg">
                  <h3 className="text-base font-bold text-white mb-2">YOUR MEMBERSHIP</h3>
                  <p className="text-xs text-slate-400 mb-4 truncate">{userEmail}</p>
                  
                  <div className="p-4 bg-slate-950 border border-slate-800 rounded-xl text-xs space-y-2 mb-4">
                    <div className="flex justify-between">
                      <span className="text-slate-400">{t.activePlan}:</span>
                      <span className="font-bold uppercase text-cyan-400">
                        {userPlan === "pro" && "PRO ($5)"}
                        {userPlan === "plus" && "PLUS ($8)"}
                        {(userPlan === "free" || userPlan === "basic") && "BASIC ($0)"}
                      </span>
                    </div>
                    <div className="flex justify-between pt-1 border-t border-slate-800">
                      <span className="text-slate-400">{selectedDay} Günlük Kullanım:</span>
                      <span className="font-bold text-amber-400">{currentDayHabits.length} / {getPlanLimit(userPlan)}</span>
                    </div>
                  </div>
                  <button
                    onClick={() => setShowUpgradeModal(true)}
                    className="w-full py-2.5 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-semibold rounded-xl text-xs transition shadow-lg shadow-cyan-500/20 cursor-pointer"
                  >
                    {t.upgrade}
                  </button>

                  <div className="mt-4 pt-4 border-t border-slate-800/80">
                    <div className="p-3 bg-amber-500/10 border border-amber-500/30 rounded-xl flex items-center justify-between">
                      <div>
                        <h4 className="text-[11px] font-bold text-amber-400 uppercase tracking-wider">🛠️ Geliştirici Modu</h4>
                        <p className="text-[10px] text-slate-400">Admin Yetkili Geçiş</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setIsAdminOpen(true)}
                        className="px-2.5 py-1 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-[10px] rounded-lg transition cursor-pointer"
                      >
                        Plan Değiştir
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === "habits" && (
          <div className="space-y-6">
            <div className="p-6 bg-slate-900/80 border border-slate-800/80 rounded-2xl shadow-lg space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h3 className="text-base font-bold text-white">{t.focusLevelText}</h3>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Seviye, yapay zeka tarafından günün görev yükü analiz edilerek otomatik belirlenir.
                  </p>
                </div>
                {aiEvaluatedFocus && (
                  <span className="text-xs font-bold text-cyan-400 bg-cyan-500/10 px-3 py-1 rounded-full border border-cyan-500/30">
                    AI Değerlendirmesi: Sev. {aiEvaluatedFocus}
                  </span>
                )}
              </div>

              <div className="p-4 bg-gradient-to-r from-cyan-950/60 via-slate-950 to-indigo-950/60 border border-cyan-500/40 rounded-xl shadow-md">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <span className="text-xl">🤖</span>
                    <div>
                      <h4 className="text-xs font-black text-cyan-400 uppercase tracking-wider mb-1">
                        {isTr ? "Canlı AI Üretimi Odak İpucu" : "Realtime AI Generated Tip"}
                      </h4>
                      <p className="text-xs text-slate-200 leading-relaxed font-medium">
                        {currentDayHabits.length < 4
                          ? "Zihinsel Odak analizi ve AI ipuçlarının aktifleşmesi için seçili güne en az 4 görev eklemelisiniz."
                          : isTipLoading
                          ? "AI anlık durumunuzu analiz ediyor ve tavsiye üretiyor..."
                          : realtimeAiTip}
                      </p>
                    </div>
                  </div>
                  {aiEvaluatedFocus && (
                    <button
                      type="button"
                      onClick={() => generateRealtimeTip(aiEvaluatedFocus)}
                      className="p-1.5 bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-500/30 text-cyan-400 rounded-lg text-xs font-bold transition cursor-pointer shrink-0"
                      title="Yeni İpucu Üret"
                    >
                      🔄
                    </button>
                  )}
                </div>
              </div>
            </div>

            <div className="p-6 bg-slate-900/80 border border-slate-800/80 rounded-2xl shadow-lg">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="text-lg shrink-0">🤖</span>
                  <h3 className="text-base font-bold text-white leading-snug">
                    {t.addHabitTitle}{" "}
                    <span className="text-cyan-400 whitespace-nowrap">({selectedDay})</span>
                  </h3>
                </div>
                <span className="text-xs font-bold text-cyan-400 bg-cyan-500/10 px-2.5 py-1 rounded-lg border border-cyan-500/20 whitespace-nowrap shrink-0">
                  {currentDayHabits.length}/{getPlanLimit(userPlan)} {isTr ? "Rutin" : "Routines"}
                </span>
              </div>
              <form onSubmit={handleAddHabitAl} className="flex flex-col sm:flex-row gap-3">
                <input
                  type="text"
                  maxLength={50}
                  placeholder={t.taskTitlePlaceholder}
                  value={newHabitTitle}
                  onChange={(e) => setNewHabitTitle(e.target.value)}
                  className="flex-1 min-w-0 px-4 py-3 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-200 focus:outline-none focus:border-cyan-500 transition"
                />
                <button
                  type="submit"
                  disabled={aiScheduling}
                  className="px-5 py-3 bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 text-white font-bold rounded-xl text-xs shadow-lg shadow-cyan-500/20 transition hover:opacity-95 disabled:opacity-50 flex items-center justify-center gap-2 cursor-pointer shrink-0 whitespace-nowrap"
                >
                  {aiScheduling ? <span>{t.addingAl}</span> : <span>{t.addHabitBtn}</span>}
                </button>
              </form>
            </div>

            <div className="p-6 bg-slate-900/80 border border-slate-800/80 rounded-2xl shadow-lg space-y-4">
              <h3 className="text-base font-bold text-white">{isTr ? "Aktif Rutinleriniz" : "Your Active Routines"} ({selectedDay})</h3>
              {currentDayHabits.length === 0 ? (
                <div className="text-center py-6 text-slate-500 text-xs border border-dashed border-slate-800 rounded-xl">
                  {isTr ? `${selectedDay} günü için aktif rutin bulunmuyor.` : "No active routines for this day."}
                </div>
              ) : (
                <div className="space-y-3">
                  {currentDayHabits.map((habit) => (
                    <div
                      key={habit.id}
                      className="p-4 rounded-xl border border-slate-800 bg-slate-950 flex flex-col gap-3"
                    >
                      <div className="flex items-center justify-between gap-3">
                        <div className="min-w-0 flex-1">
                          <div className="text-xs font-semibold text-slate-200 flex items-center gap-1.5 truncate">
                            {habit.isManual && <span className="text-amber-400 text-[10px] font-bold">[Sabit]</span>}
                            {habit.title}
                          </div>
                          <div className="flex flex-wrap gap-2 mt-1">
                            <span className="text-[10px] text-slate-400 bg-slate-900 px-2 py-0.5 rounded">{habit.category}</span>
                            <span className="text-[10px] text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded font-bold">Beyin Yükü: Sev. {habit.level}</span>
                            <span className="text-[10px] text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded font-mono font-bold">Saat: {habit.suggestedTime}</span>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => openEditModal(habit)}
                            className="px-2.5 py-1.5 bg-slate-800 hover:bg-cyan-500/20 text-cyan-400 border border-slate-700 font-bold rounded-lg text-xs transition cursor-pointer"
                          >
                            ✏️
                          </button>
                          <button
                            type="button"
                            onClick={() => deleteHabit(habit.id)}
                            className="px-3 py-1.5 bg-red-500/10 hover:bg-red-500/20 border border-red-500/30 text-red-400 font-bold rounded-lg text-xs transition cursor-pointer"
                          >
                            {isTr ? "Sil" : "Delete"}
                          </button>
                        </div>
                      </div>

                      {habit.taskTip && (
                        <div className="p-3 rounded-lg bg-indigo-950/60 border border-indigo-500/30 flex items-start gap-2.5">
                          <span className="text-sm">💡</span>
                          <div>
                            <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-wider block">
                              AI Task-Tip
                            </span>
                            <p className="text-xs text-slate-300 mt-0.5 leading-relaxed">
                              {habit.taskTip}
                            </p>
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === "analytics" && (
          <div className="space-y-6">
            <div className="p-6 bg-slate-900/80 border border-slate-800/80 rounded-2xl shadow-lg space-y-6">
              <div>
                <h3 className="text-base font-bold text-white">
                  {isTr ? "Biyometri & HRV Trend Analizi" : "Biometrics & HRV Trend Analysis"}
                </h3>
                <p className="text-xs text-slate-400 mt-1">
                  {isTr
                    ? "Bluetooth cihazından alınan gerçek ölçümlerle oluşturulan haftalık kalp hızı ve HRV özeti."
                    : "Weekly heart rate and HRV summary built from real measurements via your Bluetooth device."}
                </p>
              </div>

              {!btConnected && !btLiveBpm ? (
                <div className="bg-slate-950 border border-dashed border-slate-800 rounded-2xl p-8 flex flex-col items-center justify-center text-center space-y-4">
                  <div className="w-14 h-14 rounded-full bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-2xl">
                    ⌚
                  </div>
                  <div className="space-y-1 max-w-md">
                    <h4 className="text-sm font-bold text-white">
                      {isTr ? "Henüz Yeterli Veri Toplanmadı" : "Not Enough Data Yet"}
                    </h4>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      {isTr
                        ? "Kişisel HRV ve nabız grafiğiniz, bir Bluetooth saat veya nabız bandı bağlanıp ilk ölçümler alındığında otomatik olarak oluşturulacaktır."
                        : "Your personal HRV and heart rate chart will be generated automatically once a Bluetooth wearable is connected and starts recording."}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveTab("settings")}
                    className="px-5 py-2.5 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-bold text-xs rounded-xl transition shadow-lg shadow-cyan-500/20 cursor-pointer"
                  >
                    {isTr ? "Ayarlardan Cihaz Bağla →" : "Connect Device in Settings →"}
                  </button>
                </div>
              ) : (
                <div className="bg-slate-950 border border-slate-800 rounded-2xl p-6 space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                      <span className="text-xs font-bold text-emerald-400">
                        {hrvHistory.length >= 7
                          ? isTr
                            ? "Haftalık Veri Hazır (7/7 Gün)"
                            : "Weekly Data Ready (7/7 Days)"
                          : isTr
                          ? `Kalibrasyon Sürüyor (${Math.max(1, hrvHistory.length)}/7 Gün)`
                          : `Calibrating (Day ${Math.max(1, hrvHistory.length)} of 7)`}
                      </span>
                    </div>
                    <span className="text-[11px] text-slate-400 font-mono">
                      {btDeviceName || (isTr ? "Bağlı Cihaz" : "Connected Device")}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="p-4 bg-slate-900/90 border border-slate-800 rounded-xl">
                      <span className="text-[11px] text-slate-400 block">
                        {isTr ? "Anlık Nabız" : "Live Heart Rate"}
                      </span>
                      <div className="text-2xl font-black text-cyan-400 mt-1">
                        {btLiveBpm ?? "--"} <span className="text-xs font-semibold text-slate-400">bpm</span>
                      </div>
                    </div>
                    <div className="p-4 bg-slate-900/90 border border-slate-800 rounded-xl">
                      <span className="text-[11px] text-slate-400 block">
                        {isTr ? "Anlık RR-Aralığı (HRV)" : "Live RR-Interval (HRV)"}
                      </span>
                      <div className="text-2xl font-black text-purple-400 mt-1">
                        {btLiveHrv ?? "--"} <span className="text-xs font-semibold text-slate-400">ms</span>
                      </div>
                    </div>
                  </div>

                  {hrvHistory.length >= 2 && (
                    <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-4">
                      <div className="flex justify-between items-center text-[11px] text-slate-400 mb-3">
                        <span>{isTr ? "Günlük Ortalama Nabız (bpm)" : "Daily Avg Heart Rate (bpm)"}</span>
                        <span className="font-mono text-cyan-400">
                          {hrvHistory.length} {isTr ? "gün kayıtlı" : "days recorded"}
                        </span>
                      </div>
                      <svg className="w-full h-36 overflow-visible" viewBox="0 0 420 120">
                        <polyline
                          fill="none"
                          stroke="#22d3ee"
                          strokeWidth="3"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          points={hrvHistory
                            .map((pt, i) => {
                              const x =
                                hrvHistory.length === 1
                                  ? 210
                                  : (i / (hrvHistory.length - 1)) * 380 + 20;
                              const clamped = Math.min(120, Math.max(40, pt.bpm));
                              const y = 100 - ((clamped - 40) / 80) * 80;
                              return `${x},${y}`;
                            })
                            .join(" ")}
                        />
                        {hrvHistory.map((pt, i) => {
                          const x =
                            hrvHistory.length === 1
                              ? 210
                              : (i / (hrvHistory.length - 1)) * 380 + 20;
                          const clamped = Math.min(120, Math.max(40, pt.bpm));
                          const y = 100 - ((clamped - 40) / 80) * 80;
                          return (
                            <g key={pt.date}>
                              <circle cx={x} cy={y} r="4.5" className="fill-cyan-400 stroke-slate-950 stroke-2" />
                              <text x={x} y={y - 8} textAnchor="middle" className="text-[9px] fill-cyan-300 font-bold">
                                {pt.bpm}
                              </text>
                              <text x={x} y="116" textAnchor="middle" className="text-[9px] fill-slate-400">
                                {pt.label}
                              </text>
                            </g>
                          );
                        })}
                      </svg>
                    </div>
                  )}

                  <div className="space-y-2">
                    <div className="flex justify-between text-[11px] text-slate-400">
                      <span>{isTr ? "Haftalık grafik ilerlemesi" : "Weekly chart progress"}</span>
                      <span className="font-bold text-cyan-400">
                        {Math.min(7, Math.max(1, hrvHistory.length))} / 7
                      </span>
                    </div>
                    <div className="w-full h-2 bg-slate-900 rounded-full overflow-hidden border border-slate-800">
                      <div
                        className="h-full bg-gradient-to-r from-cyan-500 to-emerald-400 transition-all duration-500"
                        style={{
                          width: `${Math.min(100, (Math.max(1, hrvHistory.length) / 7) * 100)}%`,
                        }}
                      />
                    </div>
                    <p className="text-[11px] text-slate-500">
                      {isTr
                        ? "Her ölçüm bugünün ortalamasına eklenir ve cihazınızda saklanır."
                        : "Every measurement is averaged into today's entry and saved locally."}
                    </p>
                  </div>
                </div>
              )}
              {/* 3 GÜNLÜK HRV TÜKENMİŞLİK ERKEN UYARI KARTI */}
              <div className="p-4 bg-slate-950 border border-slate-800 rounded-xl space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <h4 className="text-xs font-bold uppercase tracking-wider flex items-center gap-2 text-amber-400">
                    🛡️ {isTr ? "Tükenmişlik Erken Uyarı Sistemi (3 Günlük HRV)" : "Burnout Early Warning (3-Day HRV)"}
                  </h4>
                  {userPlan === "free" || userPlan === "basic" ? (
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-900 border border-slate-700 text-slate-400">
                      PRO
                    </span>
                  ) : burnoutStatus.ready ? (
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${
                        burnoutStatus.level === "high"
                          ? "bg-red-500/15 border-red-500/30 text-red-400"
                          : burnoutStatus.level === "medium"
                          ? "bg-amber-500/15 border-amber-500/30 text-amber-400"
                          : "bg-emerald-500/15 border-emerald-500/30 text-emerald-400"
                      }`}
                    >
                      {burnoutStatus.level === "high"
                        ? isTr ? "Yüksek Risk" : "High Risk"
                        : burnoutStatus.level === "medium"
                        ? isTr ? "Orta Risk" : "Moderate Risk"
                        : isTr ? "Düşük Risk" : "Low Risk"}
                    </span>
                  ) : null}
                </div>

                {userPlan === "free" || userPlan === "basic" ? (
                  <p className="text-xs text-slate-400">
                    {isTr
                      ? "3 günlük HRV trendine göre otomatik tükenmişlik uyarısı almak için Pro veya Plus plana geçin."
                      : "Upgrade to Pro or Plus to unlock automatic burnout alerts based on your 3-day HRV trend."}
                  </p>
                ) : !burnoutStatus.ready ? (
                  <p className="text-xs text-slate-400">
                    {isTr
                      ? `Erken uyarı analizi için en az 3 günlük HRV ölçümü gerekiyor (${hrvHistory.filter((d) => d.hrvMs != null).length}/3 gün).`
                      : `At least 3 days of HRV data are needed (${hrvHistory.filter((d) => d.hrvMs != null).length}/3 days).`}
                  </p>
                ) : (
                  <p className="text-xs text-slate-300 leading-relaxed">
                    {burnoutStatus.level === "high"
                      ? isTr
                        ? `Dikkat! Son 3 günlük ortalama RR-Aralığın ${burnoutStatus.avgHrv} ms (${burnoutStatus.trend} ms değişim). Zihinsel ve fiziksel yorgunluk belirtileri artmış olabilir; bugün ağır görevleri azaltıp dinlenmeye öncelik ver.`
                        : `Warning! Your 3-day average RR-Interval is ${burnoutStatus.avgHrv} ms (${burnoutStatus.trend} ms change). Consider reducing heavy tasks and prioritizing recovery today.`
                      : burnoutStatus.level === "medium"
                      ? isTr
                        ? `Son 3 günlük ortalama RR-Aralığın ${burnoutStatus.avgHrv} ms (${burnoutStatus.trend > 0 ? "+" : ""}${burnoutStatus.trend} ms). Hafif bir yorgunluk eğilimi var; uyku ve mola aralıklarını aksatma.`
                        : `Your 3-day average RR-Interval is ${burnoutStatus.avgHrv} ms (${burnoutStatus.trend > 0 ? "+" : ""}${burnoutStatus.trend} ms). Mild fatigue trend detected; protect your sleep and breaks.`
                      : isTr
                      ? `Harika gidiyorsun! Son 3 günlük ortalama RR-Aralığın ${burnoutStatus.avgHrv} ms ve toparlanma dengen stabil görünüyor.`
                      : `Looking great! Your 3-day average RR-Interval is ${burnoutStatus.avgHrv} ms and your recovery balance is stable.`}
                  </p>
                )}
              </div>

              <div className="p-4 bg-slate-950 border border-cyan-500/30 rounded-xl space-y-2">
                <h4 className="text-xs font-bold text-cyan-400 uppercase tracking-wider flex items-center gap-2">
                  🤖 {isTr ? "AI Biyometri Özet ve Fayda Analizi" : "AI Biometrics Summary & Insights"}
                </h4>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {isTr
                    ? "HRV (Kalp Hızı Değişkenliği), kalp atışları arasındaki milisaniye (ms) cinsinden küçük değişimleri ölçerek otonom sinir sisteminizin stres ve toparlanma dengesini gösterir. Daha yüksek HRV (ms) değerleri genellikle vücudunuzun fiziksel ve zihinsel yüklere uyum sağlama kapasitesinin yüksek olduğuna işaret eder."
                    : "HRV (Heart Rate Variability) measures millisecond (ms) variations between heartbeats to reflect your autonomic nervous system's stress and recovery balance. Higher HRV (ms) values generally indicate stronger recovery and adaptability."}
                </p>
              </div>
                            {/* PLUS: HRV & SAĞLIK PDF RAPORU */}
              <div className="p-4 bg-slate-950 border border-purple-500/30 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h4 className="text-xs font-bold text-purple-400 uppercase tracking-wider flex items-center gap-2">
                    📄 {isTr ? "HRV & Sağlık PDF Raporu" : "HRV & Health PDF Report"}
                  </h4>
                  <p className="text-[11px] text-slate-400 mt-0.5">
                    {isTr
                      ? "7 günlük nabız, RR-aralığı (HRV) ve tükenmişlik özetini PDF olarak dışa aktar."
                      : "Export your 7-day heart rate, HRV, and burnout summary as a PDF."}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleExportHrvPdf}
                  className="px-4 py-2 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-bold text-xs rounded-xl transition cursor-pointer shrink-0 whitespace-nowrap"
                >
                  {userPlan === "plus"
                    ? isTr ? "PDF Olarak İndir" : "Export PDF"
                    : isTr ? "🔒 Plus ile İndir" : "🔒 Plus Feature"}
                </button>
              </div>

            </div>
          </div>
        )}

        {activeTab === "group" && (
          <div className="space-y-6">
            <div className="p-6 bg-slate-900/80 border border-purple-500/30 rounded-2xl shadow-xl relative overflow-hidden">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xl">👥</span>
                    <h3 className="text-lg font-bold text-white">{t.groupTitle}</h3>
                  </div>
                  <p className="text-xs text-slate-400 mt-1">{t.groupSub}</p>
                </div>
                {userPlan !== "plus" && (
                  <button
                    onClick={() => setShowUpgradeModal(true)}
                    className="px-4 py-2 bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-bold text-xs rounded-xl shadow-lg shadow-purple-500/20 hover:opacity-90 transition cursor-pointer"
                  >
                    {t.getPlus}
                  </button>
                )}
              </div>

              <div className="relative">
                {userPlan !== "plus" ? (
                  <div className="bg-slate-950/70 backdrop-blur-md flex flex-col items-center justify-center p-8 text-center rounded-xl border border-purple-500/30">
                    <div className="w-14 h-14 rounded-full bg-purple-500/10 border border-purple-500/30 flex items-center justify-center text-2xl mb-3 shadow-lg shadow-purple-500/20">
                      🔒
                    </div>
                    <h4 className="text-base font-bold text-white mb-1">{t.lockedTitle}</h4>
                    <p className="text-xs text-slate-400 max-w-md mb-5">{t.lockedSub}</p>
                    <button
                      onClick={() => setShowUpgradeModal(true)}
                      className="px-6 py-3 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-extrabold text-xs rounded-xl shadow-xl shadow-purple-500/30 transition transform hover:scale-105 cursor-pointer"
                    >
                      {t.getPlus}
                    </button>
                  </div>
                ) : !currentRoom ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Yeni Oda Oluştur */}
                    <form onSubmit={handleCreateRoom} className="p-5 bg-slate-950 border border-slate-800 rounded-xl space-y-3">
                      <h4 className="text-sm font-bold text-white">
                        {isTr ? "✨ Yeni Odak Odası Oluştur" : "✨ Create Focus Room"}
                      </h4>
                      <p className="text-[11px] text-slate-400">
                        {isTr ? "Oluşturduğun davet kodunu arkadaşlarınla paylaş (max 10 kişi)." : "Share your invite code with up to 10 friends."}
                      </p>
                      <input
                        type="text"
                        maxLength={30}
                        placeholder={isTr ? "Oda Adı (Örn: YKS Ekibi)" : "Room Name"}
                        value={roomNameInput}
                        onChange={(e) => setRoomNameInput(e.target.value)}
                        className="w-full px-3 py-2.5 bg-slate-900 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-purple-500"
                      />
                      <button
                        type="submit"
                        disabled={roomLoading}
                        className="w-full py-2.5 bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-bold text-xs rounded-xl cursor-pointer disabled:opacity-50"
                      >
                        {roomLoading ? "..." : isTr ? "Oda Oluştur" : "Create Room"}
                      </button>
                    </form>

                    {/* Davet Kodu ile Katıl */}
                    <form onSubmit={handleJoinRoom} className="p-5 bg-slate-950 border border-slate-800 rounded-xl space-y-3">
                      <h4 className="text-sm font-bold text-white">
                        {isTr ? "🔑 Davet Kodu ile Katıl" : "🔑 Join with Invite Code"}
                      </h4>
                      <p className="text-[11px] text-slate-400">
                        {isTr ? "Arkadaşının paylaştığı 6 haneli kodu gir." : "Enter the 6-character code shared by your friend."}
                      </p>
                      <input
                        type="text"
                        maxLength={6}
                        placeholder={isTr ? "ÖRN: AB12CD" : "E.G. AB12CD"}
                        value={inviteCodeInput}
                        onChange={(e) => setInviteCodeInput(e.target.value.toUpperCase())}
                        className="w-full px-3 py-2.5 bg-slate-900 border border-slate-800 rounded-xl text-xs text-white font-mono uppercase tracking-widest focus:outline-none focus:border-cyan-500"
                      />
                      <button
                        type="submit"
                        disabled={roomLoading}
                        className="w-full py-2.5 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs rounded-xl cursor-pointer disabled:opacity-50"
                      >
                        {roomLoading ? "..." : isTr ? "Odaya Katıl" : "Join Room"}
                      </button>
                    </form>

                    {roomError && (
                      <p className="md:col-span-2 text-xs font-semibold text-red-400">{roomError}</p>
                    )}
                  </div>
                ) : (
                  <div className="space-y-4">
                    {/* Aktif Oda Başlığı */}
                    <div className="p-4 bg-slate-950 border border-purple-500/30 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div>
                        <h4 className="text-sm font-bold text-white">{currentRoom.name}</h4>
                        <p className="text-[11px] text-slate-400 mt-0.5">
                          {isTr ? "Davet Kodu:" : "Invite Code:"}{" "}
                          <span className="font-mono font-bold text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded border border-cyan-500/20">
                            {currentRoom.invite_code}
                          </span>
                          <span className="ml-2 text-slate-500">({roomMembers.length}/10)</span>
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={fetchUserRoom}
                          className="px-3 py-1.5 bg-slate-900 hover:bg-slate-800 border border-slate-700 text-cyan-400 text-xs font-bold rounded-lg cursor-pointer"
                        >
                          🔄 {isTr ? "Yenile" : "Refresh"}
                        </button>
                        <button
                          type="button"
                          onClick={handleLeaveRoom}
                          className="px-3 py-1.5 bg-red-500/10 hover:bg-red-500/20 border border-red-500/30 text-red-400 text-xs font-bold rounded-lg cursor-pointer"
                        >
                          {isTr ? "Ayrıl" : "Leave"}
                        </button>
                      </div>
                    </div>

                    {/* Kendi Durumunu Güncelle */}
                    <div className="flex flex-col sm:flex-row gap-2">
                      <input
                        type="text"
                        maxLength={40}
                        placeholder={isTr ? "Şu an ne yapıyorsun?" : "What are you working on?"}
                        value={myStatusInput}
                        onChange={(e) => setMyStatusInput(e.target.value)}
                        className="flex-1 px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-cyan-500"
                      />
                      <button
                        type="button"
                        onClick={handleUpdateMyStatus}
                        disabled={roomLoading}
                        className="px-4 py-2 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs rounded-xl cursor-pointer whitespace-nowrap"
                      >
                        {isTr ? "Durumu Güncelle" : "Update Status"}
                      </button>
                    </div>

                    {/* Üye Listesi */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {roomMembers.map((member) => (
                        <div key={member.id} className="p-4 bg-slate-950 border border-slate-800 rounded-xl flex items-center justify-between gap-3">
                          <div className="flex items-center gap-3 min-w-0">
                            <div className="w-10 h-10 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center font-bold text-white text-xs shrink-0">
                              {(member.display_name || "?").charAt(0).toUpperCase()}
                            </div>
                            <div className="min-w-0">
                              <h4 className="text-xs font-bold text-white truncate">{member.display_name}</h4>
                              <p className="text-[11px] text-cyan-400 font-medium mt-0.5 truncate">{member.status}</p>
                            </div>
                          </div>
                          <div className="text-right shrink-0">
                            <span className="text-[10px] bg-slate-900 text-slate-300 px-2 py-0.5 rounded border border-slate-800 block">
                              {member.focus_level}
                            </span>
                            <span className="text-[10px] text-purple-400 font-mono block mt-1">
                              {member.hrv}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {activeTab === "settings" && (
          <div className="space-y-8 max-w-4xl">
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs text-slate-400">
                {isTr ? "Tüm tercihlerin otomatik olarak buluta kaydedilir." : "All preferences are automatically synced."}
              </p>
              {settingsSaved && (
                <span className="px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-[11px] font-bold shrink-0">
                  ✓ {isTr ? "Kaydedildi" : "Saved"}
                </span>
              )}
            </div>

            {updateMsg && (
              <div className="p-4 bg-cyan-500/10 border border-cyan-500/30 rounded-xl text-cyan-400 text-xs font-bold">
                {updateMsg}
              </div>
            )}
            
            <div className="p-6 bg-slate-900/90 border border-slate-800 rounded-2xl space-y-6">
              <h3 className="text-sm font-bold text-cyan-400 tracking-wider">{t.sec1Title}</h3>
              <div className="flex items-center justify-between gap-4 opacity-75">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h4 className="text-sm font-bold text-white">{t.appleHealth}</h4>
                    <span className="px-2 py-0.5 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-400 text-[10px] font-bold shrink-0">
                      {isTr ? "Yakında" : "Coming Soon"}
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 mt-0.5">
                    {isTr
                      ? "Mobil uygulama (iOS & Android) ile yakında aktif olacak."
                      : "Available soon with the mobile app (iOS & Android)."}
                  </p>
                </div>
                <button
                  type="button"
                  disabled
                  className="w-11 h-6 rounded-full relative p-1 shrink-0 bg-slate-800 cursor-not-allowed opacity-60"
                  title={isTr ? "Mobil uygulama ile yakında" : "Coming soon with mobile app"}
                >
                  <div className="w-4 h-4 rounded-full bg-slate-400 translate-x-0" />
                </button>
              </div>
              <div className="flex items-center justify-between gap-4 pt-4 border-t border-slate-800/80">
                <div className="min-w-0">
                  <h4 className="text-sm font-bold text-white">{t.autoFocus}</h4>
                  <p className="text-xs text-slate-400 mt-0.5">{t.autoFocusSub}</p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    const next = !autoFocusSync;
                    setAutoFocusSync(next);
                    saveSettings({ autoFocusSync: next });
                  }}
                  className={`w-11 h-6 rounded-full transition-colors relative p-1 cursor-pointer shrink-0 ${autoFocusSync ? "bg-cyan-500" : "bg-slate-800"}`}
                >
                  <div className={`w-4 h-4 rounded-full bg-white transition-transform ${autoFocusSync ? "translate-x-5" : "translate-x-0"}`} />
                </button>
              </div>

              {/* OTOMATİK CANLI CİHAZ DURUM KARTI */}
              <div className="pt-4 border-t border-slate-800/80">
                <div className="p-4 bg-slate-950 border border-slate-800 rounded-xl space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex items-start sm:items-center gap-3 min-w-0">
                      <div
                        className={`w-10 h-10 rounded-xl flex items-center justify-center text-lg border shrink-0 ${
                          btConnected
                            ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-400"
                            : "bg-slate-900 border-slate-800 text-slate-500"
                        }`}
                      >
                        ⌚
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <h4 className="text-xs font-bold text-white break-words">
                            {btConnected ? btDeviceName : isTr ? "Cihaz Bağlı Değil" : "No Device Connected"}
                          </h4>
                          {btConnected && (
                            <span className="px-2 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-[10px] font-bold animate-pulse shrink-0">
                              ● {isTr ? "Canlı" : "Live"}
                            </span>
                          )}
                        </div>
                        <p className="text-[11px] text-slate-400 mt-0.5 leading-relaxed">
                          {btConnected
                            ? `${isTr ? "Anlık Veri:" : "Live Data:"} ${btLiveBpm ? `${btLiveBpm} bpm` : "--"}${
                                btLiveHrv ? ` • RR: ${btLiveHrv} ms` : ""
                              }`
                            : isTr
                            ? "Saat, yüzük veya nabız bandı bağlandığında modeli burada otomatik görünür."
                            : "Device model appears automatically once paired via Bluetooth."}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 w-full sm:w-auto shrink-0">
                      {btConnected ? (
                        <button
                          type="button"
                          onClick={btDemoActive ? handleToggleDemoPulse : handleDisconnectBluetooth}
                          className="w-full sm:w-auto px-4 py-2.5 bg-red-500/15 hover:bg-red-500/25 border border-red-500/30 text-red-400 font-bold text-xs rounded-xl transition cursor-pointer whitespace-nowrap"
                        >
                          {isTr ? "Bağlantıyı Kes" : "Disconnect"}
                        </button>
                      ) : (
                        <>
                          <button
                            type="button"
                            onClick={handleConnectBluetooth}
                            disabled={btConnecting}
                            className="flex-1 sm:flex-none px-4 py-2.5 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-bold text-xs rounded-xl transition shadow-lg shadow-cyan-500/20 disabled:opacity-50 cursor-pointer whitespace-nowrap"
                          >
                            {btConnecting
                              ? isTr
                                ? "Aranıyor..."
                                : "Scanning..."
                              : isTr
                              ? "Bluetooth ile Bağla"
                              : "Connect via Bluetooth"}
                          </button>
                          <button
                            type="button"
                            onClick={handleToggleDemoPulse}
                            className="px-4 py-2.5 bg-slate-900 hover:bg-slate-800 border border-slate-700 text-cyan-300 font-bold text-xs rounded-xl transition cursor-pointer whitespace-nowrap shrink-0"
                          >
                            🧪 Demo
                          </button>
                        </>
                      )}
                    </div>
                  </div>

                  {btError && (
                    <p className="text-[11px] text-amber-400 font-medium">{btError}</p>
                  )}
                  <div className="pt-3 border-t border-slate-800/80">
  <ConnectWearableButton />
</div>

                </div>
              </div>
            </div>

            <div className="p-6 bg-slate-900/90 border border-slate-800 rounded-2xl">
              <button
                type="button"
                onClick={() => setIsCircadianOpen(!isCircadianOpen)}
                className="w-full flex items-center justify-between gap-3 cursor-pointer text-left group"
              >
                <div className="flex flex-wrap items-center gap-2 min-w-0">
                  <h3 className="text-sm font-bold text-cyan-400 tracking-wider">{t.sec2Title}</h3>
                  {!isCircadianOpen && (
                    <div className="hidden sm:flex items-center gap-1.5">
                      <span className="px-2 py-0.5 rounded-full bg-slate-950/80 border border-slate-800 text-[10px] font-medium text-slate-300 whitespace-nowrap">
                        🌙 {sleepTarget.replace(" Hours", "h")}
                      </span>
                      <span className="px-2 py-0.5 rounded-full bg-slate-950/80 border border-slate-800 text-[10px] font-medium text-slate-300 whitespace-nowrap">
                        ☕ {caffeineBuffer.split(" ")[0]}h
                      </span>
                      <span className="px-2 py-0.5 rounded-full bg-slate-950/80 border border-slate-800 text-[10px] font-medium text-slate-300 whitespace-nowrap">
                        🌍 {(timezone.split("/")[1] || timezone).replace("_", " ")}
                      </span>
                    </div>
                  )}
                </div>
                <div
                  className={`w-7 h-7 rounded-full bg-slate-950/80 border border-slate-800 group-hover:border-cyan-500/40 flex items-center justify-center shrink-0 transition-all duration-200 ${
                    isCircadianOpen ? "rotate-180 border-cyan-500/40" : "rotate-0"
                  }`}
                >
                  <svg
                    className="w-4 h-4 text-cyan-400"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2.5}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </button>

              {isCircadianOpen && (
                <div className="space-y-6 mt-6 pt-5 border-t border-slate-800/80">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <h4 className="text-xs font-bold text-white">{t.sleepTargetTitle}</h4>
                        <span className="text-xs text-cyan-400 font-bold">{sleepTarget}</span>
                      </div>
                      <div className="bg-slate-950 border border-slate-800 rounded-xl p-3 text-center">
                        <select
                          value={sleepTarget}
                          onChange={(e) => {
                            const val = e.target.value;
                            setSleepTarget(val);
                            saveSettings({ sleepTarget: val });
                          }}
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
                      <div className="flex justify-between items-center mb-2">
                        <h4 className="text-xs font-bold text-white">{t.caffeineTitle}</h4>
                        <span className="text-xs text-cyan-400 font-bold">{caffeineBuffer.split(" ")[0]}h</span>
                      </div>
                      <div className="bg-slate-950 border border-slate-800 rounded-xl p-3 text-center">
                        <select
                          value={caffeineBuffer}
                          onChange={(e) => {
                            const val = e.target.value;
                            setCaffeineBuffer(val);
                            saveSettings({ caffeineBuffer: val });
                          }}
                          className="bg-transparent text-xs text-cyan-400 font-bold text-center focus:outline-none w-full cursor-pointer"
                        >
                          <option value={`5.0 ${t.hoursBeforeSleep}`} className="bg-slate-900 text-white">5.0 {t.hoursBeforeSleep}</option>
                          <option value={`5.5 ${t.hoursBeforeSleep}`} className="bg-slate-900 text-white">5.5 {t.hoursBeforeSleep}</option>
                          <option value={`6.0 ${t.hoursBeforeSleep}`} className="bg-slate-900 text-white">6.0 {t.hoursBeforeSleep}</option>
                          <option value={`6.5 ${t.hoursBeforeSleep}`} className="bg-slate-900 text-white">6.5 {t.hoursBeforeSleep}</option>
                          <option value={`7.0 ${t.hoursBeforeSleep}`} className="bg-slate-900 text-white">7.0 {t.hoursBeforeSleep}</option>
                          <option value={`7.5 ${t.hoursBeforeSleep}`} className="bg-slate-900 text-white">7.5 {t.hoursBeforeSleep}</option>
                          <option value={`8.0 ${t.hoursBeforeSleep}`} className="bg-slate-900 text-white">8.0 {t.hoursBeforeSleep}</option>
                          <option value={`8.5 ${t.hoursBeforeSleep}`} className="bg-slate-900 text-white">8.5 {t.hoursBeforeSleep}</option>
                          <option value={`9.0 ${t.hoursBeforeSleep}`} className="bg-slate-900 text-white">9.0 {t.hoursBeforeSleep}</option>
                          <option value={`9.5 ${t.hoursBeforeSleep}`} className="bg-slate-900 text-white">9.5 {t.hoursBeforeSleep}</option>
                          <option value={`10.0 ${t.hoursBeforeSleep}`} className="bg-slate-900 text-white">10.0 {t.hoursBeforeSleep}</option>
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
                    <div className="flex justify-between items-center mb-2">
                      <h4 className="text-sm font-bold text-white">{t.timezoneTitle}</h4>
                      <span className="text-xs text-cyan-400 font-bold">{timezone}</span>
                    </div>
                    <div className="bg-slate-950 border border-slate-800 rounded-xl p-3 text-center">
                      <select
                        value={timezone}
                        onChange={(e) => {
                          const val = e.target.value;
                          setTimezone(val);
                          saveSettings({ timezone: val });
                        }}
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
                  <div className="flex items-center justify-between gap-4 pt-4 border-t border-slate-800/80">
                    <div className="min-w-0">
                      <h4 className="text-sm font-bold text-white">{t.aiVoiceTitle}</h4>
                      <p className="text-xs text-slate-400 mt-0.5">{t.aiVoiceSub}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        const next = !aiVoiceBriefing;
                        setAiVoiceBriefing(next);
                        saveSettings({ aiVoiceBriefing: next });
                      }}
                      className={`w-11 h-6 rounded-full transition-colors relative p-1 cursor-pointer shrink-0 ${aiVoiceBriefing ? "bg-cyan-500" : "bg-slate-800"}`}
                    >
                      <div className={`w-4 h-4 rounded-full bg-white transition-transform ${aiVoiceBriefing ? "translate-x-5" : "translate-x-0"}`} />
                    </button>
                  </div>
                </div>
              )}
            </div>

            <div className="p-6 bg-slate-900/90 border border-slate-800 rounded-2xl space-y-4">
              <h3 className="text-sm font-bold text-cyan-400 tracking-wider">{t.sec3Title}</h3>
              <div className="p-4 bg-slate-950 border border-slate-800 rounded-xl space-y-1">
                <div className="text-xs font-bold text-white">{t.linkedAccounts}</div>
                <div className="text-xs text-slate-300">{t.connectedAs} <span className="text-cyan-400">{userEmail}</span></div>
                <div className="text-[10px] text-slate-500">{t.demoSession}</div>
              </div>
              <div className="space-y-2 text-xs font-medium">
                <button
                  type="button"
                  onClick={() => setOpenSettingPanel(openSettingPanel === "notifications" ? null : "notifications")}
                  className="w-full p-3 bg-slate-950 border border-slate-800 rounded-xl flex justify-between items-center hover:border-cyan-500 transition cursor-pointer text-left"
                >
                  <span className="text-slate-300">{t.notifications}</span>
                  <span className="text-cyan-400 font-bold">{openSettingPanel === "notifications" ? "Kapat ↑" : "Yapılandır ↓"}</span>
                </button>
                {openSettingPanel === "notifications" && (
                  <div className="p-3 bg-slate-950/70 border border-slate-800 rounded-xl text-[11px] text-slate-300">
                    {isTr ? "E-posta ve tarayıcı içi hatırlatıcılar aktif. Rutin başlangıçlarından 10 dk önce bildirim gönderilir." : "Email and in-app reminders are enabled 10 minutes before routines."}
                  </div>
                )}

                <button
                  type="button"
                  onClick={() => setOpenSettingPanel(openSettingPanel === "privacy" ? null : "privacy")}
                  className="w-full p-3 bg-slate-950 border border-slate-800 rounded-xl flex justify-between items-center hover:border-cyan-500 transition cursor-pointer text-left"
                >
                  <span className="text-slate-300">{t.privacy}</span>
                  <span className="text-cyan-400 font-bold">{openSettingPanel === "privacy" ? "Kapat ↑" : "İncele ↓"}</span>
                </button>
                {openSettingPanel === "privacy" && (
                  <div className="p-3 bg-slate-950/70 border border-slate-800 rounded-xl text-[11px] text-slate-300">
                    {isTr ? "Verilerin Supabase Auth ile korunur ve üçüncü taraflarla paylaşılmaz." : "Your data is protected via Supabase Auth and never shared with third parties."}
                  </div>
                )}

                <button
                  type="button"
                  onClick={() => setOpenSettingPanel(openSettingPanel === "support" ? null : "support")}
                  className="w-full p-3 bg-slate-950 border border-slate-800 rounded-xl flex justify-between items-center hover:border-cyan-500 transition cursor-pointer text-left"
                >
                  <span className="text-slate-300">{t.helpSupport}</span>
                  <span className="text-cyan-400 font-bold">{openSettingPanel === "support" ? "Kapat ↑" : "İletişim ↓"}</span>
                </button>
                {openSettingPanel === "support" && (
                  <div className="p-3 bg-slate-950/70 border border-slate-800 rounded-xl text-[11px] text-slate-300">
                    {isTr ? "Destek için: support@akeon.app adresine yazabilirsin." : "For support, reach out to support@akeon.app."}
                  </div>
                )}
              </div>
            </div>

            <div className="p-6 bg-slate-900/90 border border-slate-800 rounded-2xl space-y-6">
              <div className="p-4 bg-amber-500/10 border border-amber-500/30 rounded-xl flex items-center justify-between mb-4">
                <div>
                  <h4 className="text-xs font-bold text-amber-400 uppercase tracking-wider">🛠️ Geliştirici Modu (Admin Plan Geçişi)</h4>
                  <p className="text-[11px] text-slate-400 mt-0.5">Test amacıyla ödeme yapmadan hesaba Pro veya Plus plan tanımlayın.</p>
                </div>
                <button
                  type="button"
                  onClick={() => setIsAdminOpen(true)}
                  className="px-3 py-1.5 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs rounded-lg transition cursor-pointer"
                >
                  Plan Değiştir
                </button>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h3 className="text-sm font-bold text-cyan-400 tracking-wider">{t.membershipHeader}</h3>
                  <p className="text-xs text-slate-400 mt-0.5">
                    {t.activePlan}: <span className="text-white font-bold uppercase">{(userPlan === 'free' || userPlan === 'basic') ? 'Basic ($0)' : userPlan}</span>
                  </p>
                </div>
                <div className="flex items-center gap-3 bg-slate-950 px-3 py-2 border border-slate-800 rounded-xl shrink-0">
                  <span className={`text-xs font-bold whitespace-nowrap ${!isAnnual ? "text-cyan-400" : "text-slate-400"}`}>
                    {t.monthly}
                  </span>
                  <button
                    type="button"
                    onClick={() => setIsAnnual(!isAnnual)}
                    className={`w-11 h-6 rounded-full transition-colors relative p-1 cursor-pointer shrink-0 ${isAnnual ? "bg-emerald-500" : "bg-slate-800"}`}
                  >
                    <div className={`w-4 h-4 rounded-full bg-white transition-transform ${isAnnual ? "translate-x-5" : "translate-x-0"}`} />
                  </button>
                  <span className={`text-xs font-bold flex items-center gap-1.5 whitespace-nowrap ${isAnnual ? "text-emerald-400" : "text-slate-400"}`}>
                    <span>{t.annual}</span>
                    <span className="text-[10px] bg-emerald-500/20 text-emerald-400 px-2 py-0.5 rounded-full border border-emerald-500/30 whitespace-nowrap">
                      {t.save20}
                    </span>
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className={`p-6 rounded-2xl border-2 relative flex flex-col justify-between transition-all ${userPlan === "pro" ? "border-cyan-400 bg-slate-950 shadow-lg shadow-cyan-500/10" : isAnnual ? "border-emerald-500/60 bg-slate-950 shadow-lg shadow-emerald-500/10" : "border-cyan-500/50 bg-slate-950/80"}`}>
                  <span className="absolute -top-3 right-4 bg-cyan-400 text-slate-950 font-black text-[10px] px-3 py-0.5 rounded-full uppercase tracking-wider shadow-md">
                    {t.mostPopular}
                  </span>
                  <div>
                    <h4 className="text-sm font-black text-cyan-400 tracking-wider">{t.proTitle}</h4>
                    <div className="my-5">
                      <div className="flex items-baseline gap-2.5 flex-wrap">
                        {isAnnual && (
                          <span className="text-xl font-bold text-slate-500 line-through decoration-red-500/80 decoration-2">
                            $5
                          </span>
                        )}
                        <span
                          className={`text-4xl font-black transition-all duration-300 ${
                            isAnnual ? "text-emerald-400 scale-105 origin-left" : "text-white"
                          }`}
                        >
                          {isAnnual ? "$4" : "$5"}
                        </span>
                        <span className="text-xs text-slate-400 font-medium">{t.perMonth}</span>
                      </div>
                      {isAnnual && (
                        <div className="mt-2 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-[11px] font-bold">
                          <span>{isTr ? "🔥 Yıllık $12 tasarruf" : "🔥 Save $12/year"}</span>
                          <span className="text-slate-400 font-normal">($48/{isTr ? "yıl" : "yr"})</span>
                        </div>
                      )}
                    </div>
                    <div className="text-xs font-bold text-slate-200 mt-4 mb-3 flex items-center gap-1.5">
                      {t.proHeader}
                    </div>
                    <ul className="text-xs text-slate-300 space-y-2.5">
                      <li className="flex items-start gap-2"><span className="text-cyan-400">✓</span> Günlük 10 adede kadar otomatik zamanlanmış etkinlik</li>
                      <li className="flex items-start gap-2"><span className="text-cyan-400">✓</span> {t.proF2}</li>
                      <li className="flex items-start gap-2"><span className="text-cyan-400">✓</span> {t.proF3}</li>
                      <li className="flex items-start gap-2"><span className="text-cyan-400">✓</span> {t.proF4}</li>
                      <li className="flex items-start gap-2"><span className="text-cyan-400">✓</span> {t.proF5}</li>
                      <li className="flex items-start gap-2"><span className="text-cyan-400">✓</span> {t.proF6}</li>
                    </ul>
                  </div>
                  <button
                    disabled={userPlan === "pro"}
                    onClick={() => handleChangePlan("pro")}
                    className="mt-6 w-full py-3 bg-cyan-400 hover:bg-cyan-300 text-slate-950 font-extrabold rounded-xl text-xs transition shadow-lg shadow-cyan-400/20 disabled:opacity-50 cursor-pointer"
                  >
                    {userPlan === "pro" ? t.activePlan : t.trialBtn}
                  </button>
                </div>

                <div className={`p-6 rounded-2xl border-2 relative flex flex-col justify-between transition-all ${userPlan === "plus" ? "border-purple-500 bg-slate-950 shadow-lg shadow-purple-500/10" : isAnnual ? "border-emerald-500/60 bg-slate-950 shadow-lg shadow-emerald-500/10" : "border-purple-500/40 bg-slate-950/80"}`}>
                  <div>
                    <h4 className="text-sm font-black text-purple-400 tracking-wider">{t.plusTitle}</h4>
                    <div className="my-5">
                      <div className="flex items-baseline gap-2.5 flex-wrap">
                        {isAnnual && (
                          <span className="text-xl font-bold text-slate-500 line-through decoration-red-500/80 decoration-2">
                            $8
                          </span>
                        )}
                        <span
                          className={`text-4xl font-black transition-all duration-300 ${
                            isAnnual ? "text-emerald-400 scale-105 origin-left" : "text-white"
                          }`}
                        >
                          {isAnnual ? "$6.4" : "$8"}
                        </span>
                        <span className="text-xs text-slate-400 font-medium">{t.perMonth}</span>
                      </div>
                      {isAnnual && (
                        <div className="mt-2 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-[11px] font-bold">
                          <span>{isTr ? "🔥 Yıllık $19.2 tasarruf" : "🔥 Save $19.2/year"}</span>
                          <span className="text-slate-400 font-normal">($76.8/{isTr ? "yıl" : "yr"})</span>
                        </div>
                      )}
                    </div>
                    <div className="text-xs font-bold text-slate-200 mt-4 mb-3 flex items-center gap-1.5">
                      {t.plusHeader}
                    </div>
                    <ul className="text-xs text-slate-300 space-y-2.5">
                      <li className="flex items-start gap-2"><span className="text-purple-400">✓</span> Günlük 25 etkinliğe kadar / sınırsız güç görevleri</li>
                      <li className="flex items-start gap-2"><span className="text-purple-400">✓</span> {t.plusF2}</li>
                      <li className="flex items-start gap-2"><span className="text-purple-400">✓</span> {t.plusF3}</li>
                      <li className="flex items-start gap-2"><span className="text-purple-400">✓</span> {t.plusF4}</li>
                      <li className="flex items-start gap-2"><span className="text-purple-400">✓</span> {t.plusF5}</li>
                    </ul>
                  </div>
                  <button
                    disabled={userPlan === "plus"}
                    onClick={() => handleChangePlan("plus")}
                    className="mt-6 w-full py-3 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-extrabold rounded-xl text-xs transition shadow-lg shadow-purple-500/20 disabled:opacity-50 cursor-pointer"
                  >
                    {userPlan === "plus" ? t.activePlan : t.getPlusBtn}
                  </button>
                </div>
              </div>

              {userPlan !== "free" && userPlan !== "basic" && (
                <div className="pt-4 border-t border-slate-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <h4 className="text-xs font-bold text-slate-300">
                      {isTr ? "Planı Düşür veya İptal Et" : "Downgrade or Cancel Plan"}
                    </h4>
                    <p className="text-[11px] text-slate-500">
                      {isTr
                        ? "Mevcut ücretli planınızdan Basic ($0) planına geçmek için buradan işlem yapabilirsiniz."
                        : "Switch from your current paid plan back to Basic ($0)."}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setDowngradeReason("");
                      setDowngradeNote("");
                      setShowDowngradeModal(true);
                    }}
                    className="px-4 py-2 bg-slate-950 hover:bg-red-500/10 border border-slate-800 hover:border-red-500/30 text-slate-400 hover:text-red-400 text-xs font-bold rounded-xl transition cursor-pointer shrink-0"
                  >
                    {isTr ? "Basic Planına Düşür" : "Downgrade to Basic"}
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </main>

      {editingHabit && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-2xl space-y-4">
            <h3 className="text-lg font-bold text-white">✏️ Rutini Düzenle</h3>
            <div className="space-y-3">
              <div>
                <label className="block text-xs text-slate-400 mb-1">Görev Adı (Max 50 kr.)</label>
                <input
                  type="text"
                  maxLength={50}
                  value={editTitle}
                  onChange={(e) => setEditTitle(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-cyan-400 truncate"
                />
              </div>
              <div>
                <label className="block text-xs text-slate-400 mb-1">Saat Aralığı (Başlangıç ve Bitiş)</label>
                <div className="flex items-center gap-2 bg-slate-950 border border-slate-800 p-2 rounded-xl">
                  <input
                    type="time"
                    value={editStart}
                    onChange={(e) => setEditStart(e.target.value)}
                    className="bg-transparent text-center text-xs text-amber-400 font-mono focus:outline-none w-full cursor-pointer"
                  />
                  <span className="text-xs text-slate-500">-</span>
                  <input
                    type="time"
                    value={editEnd}
                    onChange={(e) => setEditEnd(e.target.value)}
                    className="bg-transparent text-center text-xs text-amber-400 font-mono focus:outline-none w-full cursor-pointer"
                  />
                </div>
              </div>
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setEditingHabit(null)}
                className="px-4 py-2 bg-slate-800 text-slate-400 rounded-xl text-xs cursor-pointer"
              >
                İptal
              </button>
              <button
                type="button"
                onClick={handleSaveEdit}
                className="px-4 py-2 bg-cyan-400 text-slate-950 font-bold rounded-xl text-xs cursor-pointer"
              >
                Kaydet
              </button>
            </div>
          </div>
        </div>
      )}

      {isAdminOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm">
          <div className="w-full max-w-sm rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-2xl space-y-4">
            <div>
              <h3 className="text-lg font-bold text-white flex items-center gap-2">⚡ Developer Admin Pass</h3>
              <p className="text-xs text-slate-400 mt-0.5">Test amacıyla planınızı anında değiştirin.</p>
            </div>

            <div className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Atanacak Plan</label>
                <select
                  value={selectedAdminPlan}
                  onChange={(e) => setSelectedAdminPlan(e.target.value as any)}
                  className="w-full rounded-xl border border-slate-700 bg-slate-800 p-2.5 text-sm font-medium text-white focus:outline-none focus:ring-2 focus:ring-cyan-400"
                >
                  <option value="free">Basic (Günlük Max 4 Rutin)</option>
                  <option value="pro">Akeon Pro (Günlük Max 10 Rutin)</option>
                  <option value="plus">Akeon Plus (Günlük Max 25 Rutin)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Admin Şifresi</label>
                <input
                  type="password"
                  placeholder="Şifreyi girin..."
                  value={adminPassword}
                  onChange={(e) => {
                    setAdminPassword(e.target.value);
                    setAdminError("");
                  }}
                  className="w-full rounded-xl border border-slate-700 bg-slate-800 p-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-cyan-400"
                />
              </div>

              {adminError && (
                <p className="text-xs font-semibold text-red-400">{adminError}</p>
              )}
            </div>

            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => {
                  setIsAdminOpen(false);
                  setAdminError("");
                }}
                className="rounded-xl px-4 py-2 text-xs font-medium text-slate-400 hover:bg-slate-800 cursor-pointer"
              >
                İptal
              </button>
              <button
                type="button"
                onClick={handleAdminBypass}
                disabled={adminLoading}
                className="rounded-xl bg-cyan-400 hover:bg-cyan-300 text-slate-950 font-bold px-4 py-2 text-xs transition-opacity disabled:opacity-50 cursor-pointer"
              >
                {adminLoading ? "Güncelleniyor..." : "Planı Etkinleştir"}
              </button>
            </div>
          </div>
        </div>
      )}

      {showUpgradeModal && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 z-50">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-lg w-full p-6 shadow-2xl relative">
            <button
              onClick={() => setShowUpgradeModal(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-white cursor-pointer"
            >
              ✕
            </button>
            <h3 className="text-xl font-bold text-white mb-2 text-center">
              {isTr ? "Üyeliğini Yükselt" : "Upgrade Your Membership"}
            </h3>
            <p className="text-xs text-slate-400 text-center mb-6">
              {isTr
                ? "Bio-Sync, Tükenmişlik Erken Uyarı ve Sınırsız AI Rutin Danışmanı özelliklerini aç."
                : "Unlock Bio-Sync, Burnout Early Warning & Unlimited AI Routine Advisor."}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
              <div
                className={`p-4 bg-slate-950 border rounded-xl flex flex-col justify-between ${
                  userPlan === "pro" ? "border-cyan-400" : "border-cyan-500/50"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="font-bold text-cyan-400 text-sm">PRO ($5/mo)</h4>
                    {userPlan === "pro" && (
                      <span className="text-[10px] font-bold bg-cyan-500/15 text-cyan-400 border border-cyan-500/30 px-2 py-0.5 rounded-full">
                        {t.activePlan}
                      </span>
                    )}
                  </div>
                  <ul className="text-[11px] text-slate-300 space-y-1 my-3">
                    <li>✓ {isTr ? "Günlük 10 Etkinlik" : "Up to 10 Daily Events"}</li>
                    <li>✓ {isTr ? "Tükenmişlik Uyarı Sistemi" : "Burnout Warning System"}</li>
                  </ul>
                </div>
                <button
                  disabled={userPlan === "pro"}
                  onClick={() => handleChangePlan("pro")}
                  className="w-full py-2 bg-cyan-400 hover:bg-cyan-300 text-slate-950 font-bold rounded-lg text-xs cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {userPlan === "pro"
                    ? t.activePlan
                    : isTr
                    ? "7 Günlük Denemeyi Başlat"
                    : "Start 7-Day Trial"}
                </button>
              </div>
              <div
                className={`p-4 bg-slate-950 border rounded-xl flex flex-col justify-between ${
                  userPlan === "plus" ? "border-purple-400" : "border-purple-500/50"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="font-bold text-purple-400 text-sm">PLUS ($8/mo)</h4>
                    {userPlan === "plus" && (
                      <span className="text-[10px] font-bold bg-purple-500/15 text-purple-400 border border-purple-500/30 px-2 py-0.5 rounded-full">
                        {t.activePlan}
                      </span>
                    )}
                  </div>
                  <ul className="text-[11px] text-slate-300 space-y-1 my-3">
                    <li>✓ {isTr ? "Günlük 25 Etkinlik" : "Up to 25 Daily Events"}</li>
                    <li>✓ {isTr ? "Social Party Odaları" : "Social Party Rooms"}</li>
                  </ul>
                </div>
                <button
                  disabled={userPlan === "plus"}
                  onClick={() => handleChangePlan("plus")}
                  className="w-full py-2 bg-purple-600 hover:bg-purple-500 text-white font-bold rounded-lg text-xs cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {userPlan === "plus" ? t.activePlan : isTr ? "Plus'a Geç" : "Get Plus"}
                </button>
              </div>
            </div>
            <button
              onClick={() => setShowUpgradeModal(false)}
              className="w-full text-center text-xs text-slate-500 hover:text-slate-300 cursor-pointer"
            >
              {isTr ? "Kapat" : "Close"}
            </button>
          </div>
        </div>
      )}

      {showDowngradeModal && (
        <div className="fixed inset-0 bg-slate-950/85 backdrop-blur-md flex items-center justify-center p-4 z-50">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-5 relative">
            <button
              onClick={() => setShowDowngradeModal(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-white cursor-pointer"
            >
              ✕
            </button>

            <div className="text-center space-y-2">
              <div className="w-12 h-12 mx-auto rounded-full bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-2xl">
                😔
              </div>
              <h3 className="text-lg font-bold text-white">
                {isTr ? "Ayrıldığını Görmek Üzücü" : "We're Sorry to See You Go"}
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                {isTr
                  ? `${userPlan.toUpperCase()} planındaki avantajlarını kaybedeceksin. Akeon'u geliştirmemiz için neden plan düşürmek istediğini paylaşır mısın?`
                  : `You'll lose access to your ${userPlan.toUpperCase()} perks. Could you tell us why you're downgrading?`}
              </p>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-300 block">
                {isTr ? "Neden ayrılmak istiyorsun?" : "Reason for downgrading"}
              </label>
              <select
                value={downgradeReason}
                onChange={(e) => setDowngradeReason(e.target.value)}
                className="w-full px-3 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-amber-500"
              >
                <option value="">{isTr ? "Bir neden seç..." : "Select a reason..."}</option>
                <option value="price">{isTr ? "Fiyat yüksek geldi" : "Too expensive"}</option>
                <option value="usage">{isTr ? "Yeterince sık kullanmıyorum" : "Not using it enough"}</option>
                <option value="features">{isTr ? "Beklediğim özellikler yok" : "Missing features I need"}</option>
                <option value="bugs">{isTr ? "Teknik sorunlar yaşadım" : "Experienced technical issues"}</option>
                <option value="other">{isTr ? "Diğer" : "Other"}</option>
              </select>

              <textarea
                rows={3}
                maxLength={250}
                placeholder={
                  isTr
                    ? "İstersen bize kısa bir not bırak (isteğe bağlı)..."
                    : "Leave us a short note (optional)..."
                }
                value={downgradeNote}
                onChange={(e) => setDowngradeNote(e.target.value)}
                className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-amber-500 resize-none"
              />
            </div>

            <div className="flex flex-col sm:flex-row gap-2 pt-1">
              <button
                type="button"
                onClick={() => setShowDowngradeModal(false)}
                className="flex-1 py-2.5 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs rounded-xl cursor-pointer transition"
              >
                {isTr ? "Planımda Kal" : "Keep My Plan"}
              </button>
              <button
                type="button"
                disabled={!downgradeReason}
                onClick={async () => {
                  await handleChangePlan("free");
                  setShowDowngradeModal(false);
                }}
                className="flex-1 py-2.5 bg-red-500/15 hover:bg-red-500/25 border border-red-500/30 text-red-400 font-bold text-xs rounded-xl cursor-pointer transition disabled:opacity-40 disabled:cursor-not-allowed"
              >
                {isTr ? "Onayla ve Basic'e Geç" : "Confirm Downgrade"}
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
