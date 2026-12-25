import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  const token = req.cookies.get("akeon_gh_token")?.value;

  if (!token) {
    return NextResponse.json(
      { connected: false, error: "Google Health hesabı bağlı değil." },
      { status: 401 }
    );
  }

  try {
    // Google Health API (v4) üzerinden HRV verilerini çek (filtresiz, son kayıtlar)
    const res = await fetch(
      `https://health.googleapis.com/v4/users/me/dataTypes/heart-rate-variability/dataPoints?pageSize=20`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: "application/json",
        },
        cache: "no-store",
      }
    );

    const data = await res.json();

    if (!res.ok) {
      return NextResponse.json(
        { connected: true, error: "Veri çekilemedi", details: data },
        { status: res.status }
      );
    }

    return NextResponse.json({
      connected: true,
      syncedAt: new Date().toISOString(),
      dataPoints: data.dataPoints || [],
    });
  } catch (err) {
    console.error("[Google Health Sync Hatası]:", err);
    return NextResponse.json({ error: "Sunucu hatası" }, { status: 500 });
  }
}
