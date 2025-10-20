import { Injectable } from '@angular/core';
import { Expense } from '../models/expense.model';
import { StorageService } from './storage.service';

@Injectable({ providedIn: 'root' })
export class ExpensesService {
  private list: Expense[] = [];
  readonly defaultPeople = ['Juan','María','Pedro'];

  constructor(private store: StorageService) {}

  async init(){ this.list = await this.store.loadList<Expense>(); }
  getAll(){ return [...this.list].sort((a,b)=> b.date.localeCompare(a.date)); }
  getRecent(n=10){ return this.getAll().slice(0,n); }

  async add(exp: Expense){ this.list.push(exp); await this.store.saveList(this.list); }
  async update(exp: Expense){ const i=this.list.findIndex(x=>x.id===exp.id); if(i>-1) this.list[i]=exp; await this.store.saveList(this.list); }
  async remove(id: string){ this.list = this.list.filter(x=>x.id!==id); await this.store.saveList(this.list); }

  monthTotal(monthISO: string){
    return this.getAll().filter(x=>x.date.startsWith(monthISO)).reduce((s,x)=>s+x.amount,0);
  }

  totalsByCategory(start: string, end: string){
    const inside = (d:string)=> d>=start && d<=end;
    const map = new Map<string,number>();
    this.getAll().filter(x=>inside(x.date)).forEach(x=>{
      map.set(x.category, (map.get(x.category)||0)+x.amount);
    });
    return map;
  }

  balanceBetween(people: string[]){
    const totals: Record<string,number> = {};
    people.forEach(p=>totals[p]=0);
    for(const e of this.getAll()){
      const share = e.amount / e.participants.length;
      for(const p of e.participants) totals[p]-=share;
      totals[e.payer]+=e.amount;
    }
    return totals;
  }
}
