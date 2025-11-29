import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { RouterModule, Routes } from '@angular/router';
import { SolutionsComponent } from './solutions.component';

const routes: Routes = [{ path: '', component: SolutionsComponent }];

@NgModule({
  declarations: [SolutionsComponent],
  imports: [CommonModule, ReactiveFormsModule, RouterModule.forChild(routes)],
})
export class SolutionsModule {}
