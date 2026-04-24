import { Routes } from '@angular/router';
import { CartDetailsComponent } from './cart-details.component/cart-details.component';
import { ProductDetailsComponent } from './product-details.component/product-details.component';
import { ListComponent } from './list/list.component';
import { CreateProductComponent } from './create-product.component/create-product.component';

export const routes: Routes = [
  { path: '', component: ListComponent },
  { path: 'product-details/:id', component: ProductDetailsComponent },
  { path: 'cart', component: CartDetailsComponent },
  { path: 'create-product', component: CreateProductComponent }
];

