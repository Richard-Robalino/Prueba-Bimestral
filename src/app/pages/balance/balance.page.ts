import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { ExpensesService } from '../../services/expenses.service';

@Component({
  selector: 'app-balance',
  standalone: true,
  imports: [CommonModule, IonicModule],
  templateUrl: './balance.page.html'
})
export class BalancePage implements OnInit {
  public Math = Math;
  totals: Record<string, number> = {};
  people: string[] = [];
  constructor(private exp: ExpensesService) {}
  async ngOnInit(){ await this.exp.init(); this.people = this.exp.defaultPeople; this.totals = this.exp.balanceBetween(this.people); }
  sign(n:number){ return n >= 0 ? 'success' : 'danger'; }
}
