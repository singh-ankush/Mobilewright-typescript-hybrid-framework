import { defineConfig } from 'mobilewright';

export default defineConfig({
  platform: 'android',
  deviceName: /Pixel 7/,
  bundleId: 'com.algosoftware.xpedeonforesite',
//   installApps: 'path/to/your/app.apk',
  timeout: 10000,

  reporter:[['html', { open: 'never' }]],

  // trace:'on',
});
