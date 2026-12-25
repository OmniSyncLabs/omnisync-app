"use client";

import { useState } from "react";
import { Capacitor } from "@capacitor/core";
import { HealthConnect } from "capacitor-health-connect";

export function ConnectWearableButton() {
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<string | null>(null);

  const isNativeAndroid = Capacitor.isNativePlatform();

  // Web: Google Health OAuth yönlendirmesi
  const handleConnect = () => {
    window.location.href = "/api/auth/google-health";
  };

  // Android Uygulaması: Doğrudan Health Connect'ten HRV Oku
  const handleHealthConnectSync = async () => {
    setLoading(true);
    setStatus(null);
    try {
      await HealthConnect.requestHealthPermissions({
        read: ["HeartRate", "HeartRateVariabilityRmssd"],
        write: [],
      });

      const endTime = new Date().toISOString();
      const startTime = new Date(
        Date.now() - 7 * 24 * 60 * 60 * 1000
      ).toISOString();

      const result = await HealthConnect.readRecords({
        type: "HeartRateVariabilityRmssd",
        timeRangeFilter: {
          type: "between",
          startTime,
          endTime,
        },
      });

      const count = result.records?.length ?? 0;
      setStatus(`Health Connect senkronize edildi (${count} HRV kaydı).`);
    } catch (err) {
      console.error("[Health Connect Hatası]:", err);
      setStatus("Hata: Health Connect izni veya verisi alınamadı.");
    } finally {
      setLoading(false);
    }
  };

  // Web Sitesi: Google Health API
  const handleGoogleHealthSync = async () => {
    setLoading(true);
    setStatus(null);
    try {
      const res = await fetch("/api/health/sync", { cache: "no-store" });
      const data = await res.json();

      if (res.status === 401) {
        setStatus("Önce 'Saat / Google Health Bağla' ile izin ver.");
        return;
      }

      if (!res.ok || data.error) {
        setStatus(`Hata: ${data.error || "Veri çekilemedi"}`);
        return;
      }

      const count = Array.isArray(data.dataPoints) ? data.dataPoints.length : 0;
      setStatus(`Senkronize edildi (${count} HRV kaydı).`);
    } catch {
      setStatus("Hata: Sunucuya ulaşılamadı.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col gap-2">
      {!isNativeAndroid && (
        <button
          type="button"
          onClick={handleConnect}
          className="inline-flex items-center justify-center rounded-xl bg-emerald-500 hover:bg-emerald-400 px-4 py-2.5 text-sm font-semibold text-white transition"
        >
          Akıllı Saat / Google Health Bağla
        </button>
      )}

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={
            isNativeAndroid ? handleHealthConnectSync : handleGoogleHealthSync
          }
          disabled={loading}
          className="inline-flex items-center justify-center rounded-xl bg-white hover:bg-slate-200 px-4 py-2 text-sm font-semibold text-slate-900 transition disabled:opacity-50"
        >
          {loading
            ? "Senkronize ediliyor..."
            : isNativeAndroid
              ? "Health Connect ile Senkronize Et"
              : "Şimdi Senkronize Et"}
        </button>

        {status && (
          <span className="text-xs text-slate-300 font-medium">{status}</span>
        )}
      </div>
    </div>
  );
}

export default ConnectWearableButton;
