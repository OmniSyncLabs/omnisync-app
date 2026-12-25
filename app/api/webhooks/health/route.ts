import { NextRequest, NextResponse } from "next/server";

// Fitbit / Polar / Garmin webhook doğrulaması (GET)
export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const verify = searchParams.get("verify");

  // Fitbit doğrulama kodu kontrolü (ENV'de tanımladığın kod ile eşleşirse 204 döner)
  if (verify) {
    if (verify === process.env.FITBIT_SUBSCRIBER_VERIFY_CODE) {
      return new NextResponse(null, { status: 204 });
    }
    return new NextResponse(null, { status: 404 });
  }

  return NextResponse.json({ status: "Akeon Health Webhook Ready" });
}

// Markalardan otomatik gelen HRV ve nabız verilerini karşılayan kısım (POST)
export async function POST(req: NextRequest) {
  try {
    const provider = req.headers.get("x-health-provider") || "fitbit";
    const payload = await req.json();

    console.log(`[Akeon Webhook] ${provider} verisi geldi:`, JSON.stringify(payload));

    // Burada gelen veriyi standart formata çevirip veritabanına kaydedeceğiz:
    // { userId, date, avgBpm, avgHrvMs, count, source: provider }

    return NextResponse.json({ ok: true, received: true }, { status: 200 });
  } catch (err) {
    console.error("[Akeon Webhook] Hata:", err);
    return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
  }
}
