import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/home/home.component').then((m) => m.HomeComponent)
  },
  {
    path: 'products/:id',
    loadComponent: () => import('./pages/product-detail/product-detail.component').then((m) => m.ProductDetailComponent)
  },
  {
    path: 'cart',
    loadComponent: () => import('./pages/cart/cart.component').then((m) => m.CartComponent)
  },
  {
    path: 'admin/products',
    loadComponent: () =>
      import('./pages/admin/admin-product-list.component').then((m) => m.AdminProductListComponent)
  },
  {
    path: 'admin/products/new',
    loadComponent: () =>
      import('./pages/admin/admin-product-form.component').then((m) => m.AdminProductFormComponent)
  },
  {
    path: 'admin/products/:id/edit',
    loadComponent: () =>
      import('./pages/admin/admin-product-form.component').then((m) => m.AdminProductFormComponent)
  },
  { path: '**', redirectTo: '' }
];
