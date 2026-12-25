import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'app.akeon.omnisync',
  appName: 'Akeon',
  webDir: 'public',
  server: {
    url: 'https://akeon-app.vercel.app/tr/dashboard',
    cleartext: true,
  },
};

export default config;
