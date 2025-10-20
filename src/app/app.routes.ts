import { Routes } from '@angular/router';
import { TabsPage } from './tabs/tabs.page';

export const routes: Routes = [
  {
    path: '',
    component: TabsPage,
    children: [
      { path: 'home', loadComponent: () => import('./pages/home/home.page').then(m => m.HomePage) },
      { path: 'balance', loadComponent: () => import('./pages/balance/balance.page').then(m => m.BalancePage) },
      { path: 'receipts', loadComponent: () => import('./pages/receipts/receipts.page').then(m => m.ReceiptsPage) },
      { path: 'report', loadComponent: () => import('./pages/report/report.page').then(m => m.ReportPage) },
      { path: '', redirectTo: 'home', pathMatch: 'full' }
    ]
  },
  { path: '**', redirectTo: '' }
];
