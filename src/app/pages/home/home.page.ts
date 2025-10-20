// src/app/pages/home/home.page.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule, DatePipe, DecimalPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule, ModalController, ToastController } from '@ionic/angular';
import { RouterModule } from '@angular/router';

import { ExpensesService } from '../../services/expenses.service';
import { Expense } from '../../models/expense.model';
import { NewExpenseModalComponent } from '../shared/new-expense-modal/new-expense-modal.component';

@Component({
  selector: 'app-home',
  standalone: true,
  // 👇 importa TODO lo que usas en el HTML
  imports: [
    CommonModule,          // NgIf, NgFor
    FormsModule,
    IonicModule,           // ion-*
    RouterModule,          // routerLink
    DatePipe,              // | date
    DecimalPipe            // | number
  ],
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
    if (data?.saved){
      this.refresh();
      (await this.toast.create({message:'Gasto guardado', duration:1400})).present();
    }
  }
}
