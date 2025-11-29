// /src/app/app.routes.ts
import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', title: 'Scents & Care', loadChildren: () => import('./pages/home-page/home-page.module').then(m => m.HomePageModule) },
  { path: 'solutions', title: 'Scent Diffuser Systems', loadChildren: () => import('./pages/solutions/solutions.module').then(m => m.SolutionsModule) },
  { path: 'products', title: 'Products', loadChildren: () => import('./pages/products/products.module').then(m => m.ProductsModule) },
  { path: 'bespoke', title: 'Bespoke Scenting', loadChildren: () => import('./pages/bespoke/bespoke.module').then(m => m.BespokeModule) },
  { path: 'gifting', title: 'Corporate Gifting & Events', loadChildren: () => import('./pages/gifting/gifting.module').then(m => m.GiftingModule) },
  { path: 'about', title: 'About & Sustainability', loadChildren: () => import('./pages/about/about.module').then(m => m.AboutModule) },
  { path: 'contact', title: 'Contact', loadChildren: () => import('./pages/contact/contact.module').then(m => m.ContactModule) },
  { path: '**', redirectTo: '' },
];