import { Injectable } from '@angular/core';
import { Category } from '../models/expense.model';

@Injectable({ providedIn: 'root' })
export class ReceiptParserService {
  parse(txt: string): { description?:string; amount?:number; dateISO?:string; category?:Category } {
    const out: any = {};
    const m = txt.match(/(?:\$|\s)(\d{1,6}(?:[.,]\d{2})?)/);
    if (m) out.amount = parseFloat(m[1].replace(',', '.'));

    const f1 = txt.match(/(\d{2})[\/\-](\d{2})[\/\-](\d{4})/);
    const f2 = txt.match(/(\d{4})[\/\-](\d{2})[\/\-](\d{2})/);
    if (f2) out.dateISO = `${f2[1]}-${f2[2]}-${f2[3]}`;
    else if (f1) out.dateISO = `${f1[3]}-${f1[2]}-${f1[1]}`;

    const low = txt.toLowerCase();
    if (/uber|taxi|bus|transporte/.test(low)) out.category = 'Transporte';
    else if (/restaurante|cena|almuerzo/.test(low)) out.category = 'Restaurantes';
    else if (/supermercado|mercado|comida/.test(low)) out.category = 'Comida';
    else out.category = 'Otros';

    const first = txt.split(/\r?\n/).map(s=>s.trim()).find(Boolean);
    if (first) out.description = first.slice(0,60);
    return out;
  }
}
