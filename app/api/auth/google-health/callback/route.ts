import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const code = searchParams.get("code");
  const error = searchParams.get("error");
  const appUrl = process.env.NEXT_PUBLIC_APP_URL || "https://omnisync-app.vercel.app";

  if (error || !code) {
    return NextResponse.redirect(`${appUrl}/tr/dashboard?health_error=denied`);
  }

  try {
    const tokenRes = await fetch("https://oauth2.googleapis.com/token", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        code,
        client_id: process.env.GOOGLE_CLIENT_ID || "",
        client_secret: process.env.GOOGLE_CLIENT_SECRET || "",
        redirect_uri: `${appUrl}/api/auth/google-health/callback`,
        grant_type: "authorization_code",
      }),
    });

    const tokens = await tokenRes.json();

    if (!tokenRes.ok || !tokens.access_token) {
      console.error("[Google Health Token Hatasi]:", tokens);
      return NextResponse.redirect(`${appUrl}/tr/dashboard?health_error=token_failed`);
    }

    // TODO: Production'da tokens.refresh_token'ı veritabanında kullanıcıya kaydet.
    // Şimdilik başarılı bağlantı ile dashboard'a yönlendir ve güvenli cookie'ye yaz.
    const res = NextResponse.redirect(`${appUrl}/tr/dashboard?health_connected=1`);
    res.cookies.set("akeon_gh_token", tokens.access_token, {
      httpOnly: true,
      secure: true,
      sameSite: "lax",
      maxAge: tokens.expires_in || 3600,
      path: "/",
    });

    return res;
  } catch (err) {
    console.error("[Google Health Callback Hatasi]:", err);
    return NextResponse.redirect(`${appUrl}/tr/dashboard?health_error=server`);
  }
}
