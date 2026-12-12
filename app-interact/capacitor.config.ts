import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.interactions.app',
  appName: 'Expert Interactions',
  webDir: 'dist',
  server: {
    androidScheme: 'https'
  }
};

export default config;
