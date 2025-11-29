import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { BespokeComponent } from './bespoke.component';

const routes: Routes = [{ path: '', component: BespokeComponent }];

@NgModule({
  declarations: [BespokeComponent],
  imports: [CommonModule, RouterModule.forChild(routes)],
})
export class BespokeModule {}
