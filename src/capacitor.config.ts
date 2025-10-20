import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.tuapp.gastos',
  appName: 'Gastos',
  webDir: 'www',
  plugins: {
    Camera: { allowEditing: false, saveToGallery: false },
    FilePicker: { readData: true }
  }
};

export default config;
