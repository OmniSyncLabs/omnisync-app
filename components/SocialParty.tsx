"use client";

import { useState, useEffect } from "react";

interface Participant {
  id: string;
  name: string;
  status: "focusing" | "break" | "ready";
  minutes: number;
  streak: number;
  isMe?: boolean;
}

const CONTENT = {
  tr: {
    title: "Odak Odaları",
    subtitle: "Sosyal Parti",
    roomCode: "Oda Kodu",
    copyCode: "Kopyala",
    copied: "Kopyalandı!",
    focusMode: "Odak (25 dk)",
    breakMode: "Mola (5 dk)",
    start: "Başlat",
    pause: "Duraklat",
    reset: "Sıfırla",
    participants: "Katılımcılar",
    statusFocusing: "Odaklanıyor",
    statusBreak: "Mola",
    statusReady: "Hazır",
    you: "Sen",
    streakLabel: "Günlük Seri",
    days: "gün",
    minsToday: "dk bugün",
    focusTip: "Oturum bittiğinde serin otomatik olarak güncellenir.",
  },
  en: {
    title: "Focus Rooms",
    subtitle: "Social Party",
    roomCode: "Room Code",
    copyCode: "Copy",
    copied: "Copied!",
    focusMode: "Focus (25m)",
    breakMode: "Break (5m)",
    start: "Start",
    pause: "Pause",
    reset: "Reset",
    participants: "Participants",
    statusFocusing: "Focusing",
    statusBreak: "Break",
    statusReady: "Ready",
    you: "You",
    streakLabel: "Daily Streak",
    days: "days",
    minsToday: "m today",
    focusTip: "Your streak updates automatically when a session completes.",
  },
};

const INITIAL_PARTICIPANTS: Participant[] = [
  { id: "me", name: "Sen", status: "ready", minutes: 0, streak: 3, isMe: true },
  { id: "u1", name: "Ece K.", status: "focusing", minutes: 42, streak: 12 },
  { id: "u2", name: "Mert A.", status: "focusing", minutes: 28, streak: 7 },
  { id: "u3", name: "Zeynep T.", status: "break", minutes: 65, streak: 19 },
];

export default function SocialParty({
  locale = "tr",
  userName,
}: {
  locale?: "tr" | "en";
  userName?: string;
}) {
  const t = CONTENT[locale];
  const [mode, setMode] = useState<"focus" | "break">("focus");
  const [secondsLeft, setSecondsLeft] = useState(25 * 60);
  const [isRunning, setIsRunning] = useState(false);
  const [copied, setCopied] = useState(false);
  const [participants, setParticipants] = useState<Participant[]>(INITIAL_PARTICIPANTS);
  const roomCode = "AKEON-204";

  const totalSeconds = mode === "focus" ? 25 * 60 : 5 * 60;
  const progress = ((totalSeconds - secondsLeft) / totalSeconds) * 100;

  useEffect(() => {
    if (!isRunning) return;
    const timer = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setIsRunning(false);
          if (mode === "focus") {
            setParticipants((list) =>
              list.map((p) =>
                p.isMe
                  ? { ...p, status: "break", minutes: p.minutes + 25, streak: p.streak + 1 }
                  : p
              )
            );
          }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [isRunning, mode]);

  useEffect(() => {
    setParticipants((list) =>
      list.map((p) =>
        p.isMe
          ? {
              ...p,
              name: userName || t.you,
              status: isRunning ? (mode === "focus" ? "focusing" : "break") : "ready",
            }
          : p
      )
    );
  }, [isRunning, mode, userName, t.you]);

  const switchMode = (newMode: "focus" | "break") => {
    setIsRunning(false);
    setMode(newMode);
    setSecondsLeft(newMode === "focus" ? 25 * 60 : 5 * 60);
  };

  const resetTimer = () => {
    setIsRunning(false);
    setSecondsLeft(mode === "focus" ? 25 * 60 : 5 * 60);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(roomCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
  const secs = String(secondsLeft % 60).padStart(2, "0");
  const myStreak = participants.find((p) => p.isMe)?.streak ?? 0;

  return (
    <div className="w-full bg-slate-900/90 border border-slate-800 rounded-2xl p-6 text-white shadow-xl space-y-6">
      {/* Üst Başlık ve Oda Kodu */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="text-[11px] font-semibold uppercase tracking-wider text-cyan-400">
            {t.subtitle}
          </span>
          <h2 className="text-xl font-bold text-slate-100">{t.title}</h2>
        </div>

        <div className="flex items-center gap-2 bg-slate-950 border border-slate-800 rounded-xl px-3 py-2">
          <span className="text-xs text-slate-400">{t.roomCode}:</span>
          <span className="text-xs font-mono font-bold text-cyan-300">{roomCode}</span>
          <button
            onClick={handleCopy}
            className="text-[11px] px-2 py-0.5 rounded-md bg-slate-800 hover:bg-slate-700 text-slate-200 transition cursor-pointer"
          >
            {copied ? t.copied : t.copyCode}
          </button>
        </div>
      </div>

      {/* Mod Seçici ve Canlı Sayaç */}
      <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-6 text-center space-y-4">
        <div className="inline-flex bg-slate-900 p-1 rounded-xl border border-slate-800">
          <button
            onClick={() => switchMode("focus")}
            className={`px-4 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
              mode === "focus"
                ? "bg-cyan-500/20 text-cyan-300 border border-cyan-500/30"
                : "text-slate-400 hover:text-slate-200"
            }`}
          >
            {t.focusMode}
          </button>
          <button
            onClick={() => switchMode("break")}
            className={`px-4 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
              mode === "break"
                ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30"
                : "text-slate-400 hover:text-slate-200"
            }`}
          >
            {t.breakMode}
          </button>
        </div>

        <div className="text-6xl font-mono font-extrabold tracking-tight text-white">
          {mins}:{secs}
        </div>

        {/* İlerleme Çubuğu */}
        <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
          <div
            className={`h-full transition-all duration-500 ${
              mode === "focus" ? "bg-gradient-to-r from-cyan-400 to-blue-500" : "bg-emerald-400"
            }`}
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Kontroller */}
        <div className="flex items-center justify-center gap-3 pt-1">
          <button
            onClick={() => setIsRunning((r) => !r)}
            className="px-6 py-2.5 rounded-xl text-sm font-semibold bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white shadow-lg shadow-cyan-500/20 transition cursor-pointer"
          >
            {isRunning ? t.pause : t.start}
          </button>
          <button
            onClick={resetTimer}
            className="px-5 py-2.5 rounded-xl text-sm font-semibold bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-300 transition cursor-pointer"
          >
            {t.reset}
          </button>
        </div>
        <p className="text-[11px] text-slate-500">{t.focusTip}</p>
      </div>

      {/* Seri Kartı */}
      <div className="flex items-center justify-between bg-amber-500/10 border border-amber-500/25 rounded-xl px-4 py-3">
        <span className="text-sm font-medium text-amber-200">{t.streakLabel}</span>
        <span className="text-base font-bold text-amber-400">
          🔥 {myStreak} {t.days}
        </span>
      </div>

      {/* Katılımcı Durumları */}
      <div className="space-y-2.5">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
          {t.participants} ({participants.length})
        </h3>
        <div className="space-y-2">
          {participants.map((p) => {
            const statusConfig =
              p.status === "focusing"
                ? { label: t.statusFocusing, badge: "bg-cyan-500/15 text-cyan-300 border-cyan-500/30", dot: "bg-cyan-400" }
                : p.status === "break"
                ? { label: t.statusBreak, badge: "bg-emerald-500/15 text-emerald-300 border-emerald-500/30", dot: "bg-emerald-400" }
                : { label: t.statusReady, badge: "bg-slate-800 text-slate-300 border-slate-700", dot: "bg-slate-400" };

            return (
              <div
                key={p.id}
                className={`flex items-center justify-between p-3 rounded-xl border ${
                  p.isMe ? "bg-slate-800/60 border-cyan-500/30" : "bg-slate-950/60 border-slate-800"
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-xs font-bold text-cyan-300">
                    {p.name.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-slate-100 flex items-center gap-2">
                      {p.name}
                      {p.isMe && (
                        <span className="text-[10px] px-1.5 py-0.5 rounded bg-cyan-500/20 text-cyan-300">
                          {t.you}
                        </span>
                      )}
                    </div>
                    <div className="text-[11px] text-slate-400">
                      {p.minutes} {t.minsToday} • 🔥 {p.streak}
                    </div>
                  </div>
                </div>

                <span
                  className={`inline-flex items-center gap-1.5 text-[11px] font-medium px-2.5 py-1 rounded-full border ${statusConfig.badge}`}
                >
                  <span className={`w-1.5 h-1.5 rounded-full ${statusConfig.dot}`} />
                  {statusConfig.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
