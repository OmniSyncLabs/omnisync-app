import createMiddleware from 'next-intl/middleware';

export default createMiddleware({
  locales: ['tr', 'en'],
  defaultLocale: 'tr'
});

export const config = {
  matcher: [
    /*
     * Aşağıdaki yollar hariç tüm isteklerde middleware çalıştır:
     * - api (API rotaları)
     * - _next/static (statik dosyalar)
     * - _next/image (görsel optimizasyon dosyaları)
     * - favicon.ico (favicon dosyası)
     */
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
};
