import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { RouterModule } from '@angular/router';
import { ReceiptsPage } from './receipts.page';

@NgModule({
  imports: [CommonModule, IonicModule, RouterModule.forChild([{ path: '', component: ReceiptsPage }])],
  declarations: [ReceiptsPage]
})
export class ReceiptsPageModule {}
