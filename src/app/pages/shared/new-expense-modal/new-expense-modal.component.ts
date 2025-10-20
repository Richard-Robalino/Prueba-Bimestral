import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule, ModalController } from '@ionic/angular';
import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';
import { Capacitor } from '@capacitor/core';
import { FilePicker } from '@capawesome/capacitor-file-picker';

import { ExpensesService } from '../../../services/expenses.service';
import { StorageService } from '../../../services/storage.service';
import { ReceiptParserService } from '../../../services/receipt-parser.service';
import { Expense } from '../../../models/expense.model';


@Component({
  selector: 'app-new-expense-modal',
  standalone: true,
  imports: [CommonModule, FormsModule, IonicModule],
  templateUrl: './new-expense-modal.component.html'
})
export class NewExpenseModalComponent {
  description = '';
  amount: any;
  category: any = 'Comida';
  payer = '';
  participants: string[] = ['Juan','María','Pedro'];
  selectedParticipants: Record<string, boolean> = { Juan:true, María:true, Pedro:true };
  dateISO = new Date().toISOString().slice(0,10);

  base64Image?: string;
  receiptPhotoPath?: string;
  receiptTextContent?: string;
  receiptTextPath?: string;

  constructor(
    private modalCtrl: ModalController,
    public exp: ExpensesService,
    private storage: StorageService,
    private parser: ReceiptParserService
  ) {}

  // ✅ Cámara: estable en web y móvil + maneja cancelación


async takePhoto() {
  try {
    const isWeb = Capacitor.getPlatform() === 'web';

    const img = await Camera.getPhoto({
      resultType: CameraResultType.Base64,
      quality: 80,
      // 🚫 Nunca usar la cámara del navegador:
      // en web forzamos SIEMPRE el selector de archivos
      source: isWeb ? CameraSource.Photos : CameraSource.Camera,
      webUseInput: isWeb
    });

    this.base64Image = img.base64String!;
  } catch (err: any) {
    const msg = String(err?.message || err).toLowerCase();
    if (msg.includes('cancel')) return; // usuario canceló
    console.error('Camera error', err);
    alert('No se pudo tomar/seleccionar la foto.');
  }
}



  // ✅ Selector .txt: maneja cancelación y autocompleta campos
  async pickTxt() {
    try {
      const res = await FilePicker.pickFiles({
        types: ['text/plain'],
        readData: true,
        // si tu versión no soporta 'limit', elimínalo:
        limit: 1
      });

      const file = res.files[0];
      if (!file?.data) return;
      const data = atob(file.data);           // base64 → texto
      this.receiptTextContent = data;

      const p = this.parser.parse(data);
      if (!this.description && p.description) this.description = p.description;
      if (!this.amount && p.amount) this.amount = p.amount;
      if (!this.dateISO && p.dateISO) this.dateISO = p.dateISO;
      if (!this.category && p.category) this.category = p.category;
    } catch (err: any) {
      const msg = String(err?.message || err).toLowerCase();
      if (msg.includes('cancel')) return;              // usuario canceló → silencioso
      console.error('FilePicker error', err);
      alert('No se pudo seleccionar el archivo .txt.');
    }
  }

  async save() {
    const selected = Object.keys(this.selectedParticipants).filter(k => this.selectedParticipants[k]);
    if (!this.base64Image) return alert('La foto del recibo es obligatoria');
    if (!this.payer) return alert('Selecciona quién pagó');
    if (!this.amount) return alert('Ingresa el monto');

    this.receiptPhotoPath = await this.storage.saveBase64Image(this.base64Image!);
    if (this.receiptTextContent) {
      this.receiptTextPath = await this.storage.saveTextFile('recibo', this.receiptTextContent);
    }

    const exp: Expense = {
      id: crypto.randomUUID(),
      description: this.description || 'Gasto',
      amount: Number(this.amount),
      category: this.category,
      payer: this.payer,
      participants: selected.length ? selected : [...this.participants],
      date: this.dateISO,
      receiptPhotoPath: this.receiptPhotoPath,
      receiptTextPath: this.receiptTextPath,
      verified: !!(this.receiptPhotoPath && this.receiptTextPath)
    };
    await this.exp.add(exp);
    this.modalCtrl.dismiss({ saved: true });
  }

  cancel(){ this.modalCtrl.dismiss(); }
}
