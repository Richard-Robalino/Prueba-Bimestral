import { Injectable } from '@angular/core';
import { Preferences } from '@capacitor/preferences';
import { Filesystem, Directory, Encoding } from '@capacitor/filesystem';

const KEY = 'GASTOS_V1';

@Injectable({ providedIn: 'root' })
export class StorageService {
  async loadList<T>(): Promise<T[]> {
    const { value } = await Preferences.get({ key: KEY });
    return value ? JSON.parse(value) : [];
  }
  async saveList<T>(data: T[]) {
    await Preferences.set({ key: KEY, value: JSON.stringify(data) });
  }
  async saveTextFile(name: string, content: string) {
    const fileName = `txt/${Date.now()}_${name}.txt`;
    await Filesystem.writeFile({ path: fileName, data: content, directory: Directory.Data, encoding: Encoding.UTF8 });
    return fileName;
  }
  async readTextFile(path: string) {
    const res = await Filesystem.readFile({ path, directory: Directory.Data, encoding: Encoding.UTF8 });
    return res.data;
  }
  async saveBase64Image(base64: string) {
    const fileName = `img/${Date.now()}.jpeg`;
    await Filesystem.writeFile({ path: fileName, data: base64, directory: Directory.Data });
    return fileName;
  }
  async getUri(path: string) {
    const { uri } = await Filesystem.getUri({ path, directory: Directory.Data });
    return uri;
  }
}
