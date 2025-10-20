import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { ExpensesService } from '../../services/expenses.service';

@Component({
  selector: 'app-report',
  standalone: true,
  imports: [CommonModule, FormsModule, IonicModule],
  templateUrl: './report.page.html'
})
export class ReportPage implements OnInit {
  public Math = Math;
  start = new Date(new Date().getFullYear(), new Date().getMonth(), 1).toISOString().slice(0,10);
  end = new Date().toISOString().slice(0,10);
  total = 0;
  perDay = 0;
  bars: Array<{label:string, value:number}> = [];
  constructor(private exp: ExpensesService) {}
  async ngOnInit(){ await this.exp.init(); this.calc(); }
  calc(){
    const map = this.exp.totalsByCategory(this.start, this.end);
    this.bars = Array.from(map.entries()).map(([label,value]) => ({label, value}));
    this.total = this.bars.reduce((s,x)=>s+x.value,0);
    const days = (new Date(this.end).getTime() - new Date(this.start).getTime())/86400000 + 1;
    this.perDay = this.total / days;
  }
}
