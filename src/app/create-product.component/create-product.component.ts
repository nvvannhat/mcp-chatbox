import { Component, inject } from '@angular/core';
import { CartService, Item } from '../services/cart.service';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ListComponent } from '../list/list.component';

@Component({
  selector: 'app-create-product.component',
  imports: [FormsModule],
  templateUrl: './create-product.component.html',
  styleUrl: './create-product.component.css',
})
export class CreateProductComponent {
  name = '';
  description = '';
  price = 0;
  imageUrl = '';
  cartService = inject(CartService);
  private router = inject(Router);
  constructor() { }

  createProduct() {
    const newItem: Item = {
      id: 0, // will be set in service
      name: this.name,
      description: this.description,
      price: this.price,
      imageUrl: this.imageUrl || 'assets/default.png'
    };
    this.cartService.addProduct(newItem);
    this.name = this.description = this.imageUrl = '';
    this.price = 0;
    this.router.navigate(['/']); // navigate back to list
  }

}
