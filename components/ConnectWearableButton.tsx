"use client";

import { useState } from "react";

export function ConnectWearableButton() {
  const [status, setStatus] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleConnect = () => {
    window.location.href = "/api/auth/google-health";
  };

  const handleSyncNow = async () => {
    setLoading(true);
    setStatus(null);
    try {
      const res = await fetch("/api/health/sync");
      const json = await res.json();

      if (res.status === 401) {
        setStatus("Önce 'Saat / Google Health Bağla' ile izin ver.");
      } else if (res.ok) {
        setStatus(`Senkronize edildi (${json.dataPoints?.length || 0} HRV kaydı).`);
      } else {
        setStatus(`Hata: ${json.error || "Bilinmeyen hata"}`);
      }
    } catch {
      setStatus("Bağlantı hatası oluştu.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-3">
      <button
        type="button"
        onClick={handleConnect}
        className="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-700 transition"
      >
        Akıllı Saat / Google Health Bağla
      </button>

      <button
        type="button"
        onClick={handleSyncNow}
        disabled={loading}
        className="rounded-lg border border-zinc-300 bg-white px-4 py-2 text-sm font-medium text-zinc-800 hover:bg-zinc-50 disabled:opacity-50 transition"
      >
        {loading ? "Çekiliyor..." : "Şimdi Senkronize Et"}
      </button>

      {status && <p className="text-xs text-zinc-600">{status}</p>}
    </div>
  );
}
