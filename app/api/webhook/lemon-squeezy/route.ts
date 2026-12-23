import { NextResponse } from 'next/server';
import crypto from 'crypto';
import { createClient } from '@supabase/supabase-js';

export async function POST(request: Request) {
  try {
    // 1. Lemon Squeezy'den gelen veriyi oku
    const rawBody = await request.text();
    const signature = request.headers.get('x-signature');
    const secret = process.env.LEMON_SQUEEZY_WEBHOOK_SECRET;

    if (!signature || !secret) {
      return NextResponse.json({ error: 'Eksik imza veya şifre' }, { status: 400 });
    }

    const hmac = crypto.createHmac('sha256', secret);
    const digest = Buffer.from(hmac.update(rawBody).digest('hex'), 'utf8');
    const signatureBuffer = Buffer.from(signature, 'utf8');

    if (
      digest.length !== signatureBuffer.length ||
      !crypto.timingSafeEqual(digest, signatureBuffer)
    ) {
      return NextResponse.json({ error: 'Geçersiz imza' }, { status: 401 });
    }

    // 2. Service Role Key ile Admin Supabase istemcisini oluştur
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

    if (!supabaseUrl || !serviceRoleKey) {
      return NextResponse.json(
        { error: 'SUPABASE_SERVICE_ROLE_KEY veya URL eksik' },
        { status: 500 }
      );
    }

    const supabaseAdmin = createClient(supabaseUrl, serviceRoleKey);

    // 3. Gelen verinin içinden Kullanıcı ID'sini ve Olayı al
    const payload = JSON.parse(rawBody);
    const eventName = payload.meta?.event_name;
    const userId = payload.meta?.custom_data?.user_id;

    if (!userId) {
      return NextResponse.json({ message: 'User ID bulunamadı' }, { status: 200 });
    }

    // 4. Paketin Adına Göre Plan Tespiti (Pro mu Plus mı?)
    const attrs = payload.data?.attributes || {};
    const combinedName = `${attrs.product_name || ''} ${attrs.variant_name || ''} ${attrs.first_order_item?.variant_name || ''}`.toLowerCase();

    let targetPlan: 'pro' | 'plus' = 'pro';
    if (combinedName.includes('plus')) {
      targetPlan = 'plus';
    }

    // 5. Ödeme Yapıldıysa Veya Abonelik Başladıysa Planı Güncelle
    if (
      eventName === 'order_created' ||
      eventName === 'subscription_created' ||
      eventName === 'subscription_updated'
    ) {
      const status = attrs.status;
      const isInactive =
        status === 'expired' || status === 'unpaid' || status === 'cancelled';

      const finalPlan = isInactive ? 'free' : targetPlan;

      // Supabase Profiles Tablosu Güncellemesi (varsa)
      await supabaseAdmin
        .from('profiles')
        .update({ plan: finalPlan, is_pro: finalPlan !== 'free' })
        .eq('id', userId);

      // Supabase Auth Metadata Güncellemesi (Dashboard burayı okuyor)
      const { error: authError } = await supabaseAdmin.auth.admin.updateUserById(userId, {
        user_metadata: { plan: finalPlan },
      });

      if (authError) {
        console.error('Auth metadata güncelleme hatası:', authError);
        return NextResponse.json({ error: authError.message }, { status: 500 });
      }
    }
    // Abonelik İptal Edildiyse Veya Süresi Bittiyse
    else if (
      eventName === 'subscription_cancelled' ||
      eventName === 'subscription_expired'
    ) {
      await supabaseAdmin
        .from('profiles')
        .update({ plan: 'free', is_pro: false })
        .eq('id', userId);

      const { error: authError } = await supabaseAdmin.auth.admin.updateUserById(userId, {
        user_metadata: { plan: 'free' },
      });

      if (authError) {
        console.error('Auth metadata sıfırlama hatası:', authError);
        return NextResponse.json({ error: authError.message }, { status: 500 });
      }
    }

    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error('Webhook hatası:', error);
    return NextResponse.json({ error: 'Sunucu hatası' }, { status: 500 });
  }
}
