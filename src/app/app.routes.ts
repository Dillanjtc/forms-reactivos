import { Routes } from '@angular/router';
import { ProductFormComponent } from './components/product-form/product-form';

export const routes: Routes = [
  {
    path: 'product-form',
    component: ProductFormComponent
  },
  {
    path: '',
    redirectTo: 'product-form',
    pathMatch: 'full'
  }
];
