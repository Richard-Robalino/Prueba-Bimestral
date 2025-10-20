export interface Participant { name: string; }
export type Category = 'Comida' | 'Restaurantes' | 'Transporte' | 'Otros';

export interface Expense {
  id: string;
  description: string;
  amount: number;
  category: Category;
  payer: string;
  participants: string[];
  date: string; // YYYY-MM-DD
  receiptPhotoPath?: string;
  receiptTextPath?: string;
  verified?: boolean;
}
