import { defineConfig } from 'mobilewright';

export default defineConfig({
  platform: 'android',
  deviceName: /Pixel 7/,
  bundleId: 'com.example.myapp',
//   installApps: 'path/to/your/app.apk',
  timeout: 10000,
});
