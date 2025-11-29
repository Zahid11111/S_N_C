import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { GiftingComponent } from './gifting.component';

const routes: Routes = [{ path: '', component: GiftingComponent }];

@NgModule({
  declarations: [GiftingComponent],
  imports: [CommonModule, RouterModule.forChild(routes)],
})
export class GiftingModule {}
