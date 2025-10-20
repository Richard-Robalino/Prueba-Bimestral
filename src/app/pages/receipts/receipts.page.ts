import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { ExpensesService } from '../../services/expenses.service';
import { StorageService } from '../../services/storage.service';
import { Expense } from '../../models/expense.model';

@Component({
  selector: 'app-receipts',
  standalone: true,
  imports: [CommonModule, IonicModule],
  templateUrl: './receipts.page.html'
})
export class ReceiptsPage implements OnInit {
  public Math = Math;
  items: Array<Expense & { imgUri?: string }> = [];
  constructor(private exp: ExpensesService, private storage: StorageService) {}
  async ngOnInit(){
    await this.exp.init();
    const list = this.exp.getAll();
    this.items = await Promise.all(list.map(async e => ({
      ...e,
      imgUri: e.receiptPhotoPath ? await this.storage.getUri(e.receiptPhotoPath) : undefined
    })));
  }
}
