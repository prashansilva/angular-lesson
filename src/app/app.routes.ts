import { Routes } from '@angular/router';
import {HomeComponent} from './features/home/home.component';
import {ProductListComponent} from './features/products/product-list/product-list.component';
import {ProductDetailComponent} from './features/products/product-detail/product-detail.component';
import {AppComponent} from './app.component';
import {CartComponent} from './features/cart/cart.component';
import {ProductFormComponent} from './features/products/product-form/product-form.component';
import {
  ReactiveFormExample1Component
} from './features/products/reactive-form-example-1/reactive-form-example-1.component';
import {
  ReactiveFormExample2Component
} from './features/products/reactive-form-example-2/reactive-form-example-2.component';
import {
  ReactiveFormExample3Component
} from './features/products/reactive-form-example-3/reactive-form-example-3.component';



export const routes: Routes = [
  { path: 'home', component: HomeComponent },
  { path: 'products', component: ProductListComponent },
  { path: 'products/add', component: ProductFormComponent },
  { path: 'products/edit/:id', component: ProductFormComponent },
  { path: 'products/:id', component: ProductDetailComponent },
  { path: 'reactive-form-1', component: ReactiveFormExample1Component },
  { path: 'reactive-form-2', component: ReactiveFormExample2Component },
  { path: 'reactive-form-3', component: ReactiveFormExample3Component },
  { path: 'cart', component: CartComponent },
  { path: '**', redirectTo: 'home' }
];

