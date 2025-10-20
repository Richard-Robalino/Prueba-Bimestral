import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule, ModalController, ToastController } from '@ionic/angular';
import { ExpensesService } from '../../services/expenses.service';
import { Expense } from '../../models/expense.model';
import { NewExpenseModalComponent } from '../shared/new-expense-modal/new-expense-modal.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, FormsModule, IonicModule],
  templateUrl: './home.page.html'
})
export class HomePage implements OnInit {
  monthISO = new Date().toISOString().slice(0,7);
  total = 0;
  recent: Expense[] = [];

  constructor(
    public exp: ExpensesService,
    private modalCtrl: ModalController,
    private toast: ToastController
  ) {}

  async ngOnInit(){ await this.exp.init(); this.refresh(); }
  refresh(){ this.total = this.exp.monthTotal(this.monthISO); this.recent = this.exp.getRecent(10); }

  async openNew(){
    const modal = await this.modalCtrl.create({ component: NewExpenseModalComponent });
    await modal.present();
    const { data } = await modal.onDidDismiss();
    if (data?.saved){ this.refresh(); (await this.toast.create({message:'Gasto guardado',duration:1400})).present(); }
  }
}
