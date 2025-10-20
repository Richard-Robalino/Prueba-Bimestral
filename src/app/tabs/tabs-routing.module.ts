import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { TabsPage } from './tabs.page';

const routes: Routes = [
  {
    path: 'tabs',
    component: TabsPage,
    children: [
      { path: 'home', loadChildren: () => import('../pages/home/home.module').then(m => m.HomePageModule) },
      { path: 'balance', loadChildren: () => import('../pages/balance/balance.module').then(m => m.BalancePageModule) },
      { path: 'receipts', loadChildren: () => import('../pages/receipts/receipts.module').then(m => m.ReceiptsPageModule) },
      { path: 'report', loadChildren: () => import('../pages/report/report.module').then(m => m.ReportPageModule) },
      { path: '', redirectTo: '/tabs/home', pathMatch: 'full' }
    ]
  },
  { path: '', redirectTo: '/tabs/home', pathMatch: 'full' }
];

@NgModule({ imports: [RouterModule.forChild(routes)], exports: [RouterModule] })
export class TabsPageRoutingModule {}
