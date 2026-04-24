import { Component, inject } from '@angular/core';
import { CartService, Item } from '../services/cart.service';
import { ActivatedRoute, Router } from '@angular/router';
import { CurrencyPipe } from '@angular/common';

@Component({
  selector: 'app-product-details.component',
  imports: [CurrencyPipe],
  standalone: true,
  templateUrl: './product-details.component.html',
  styleUrl: './product-details.component.css',
})
export class ProductDetailsComponent {
  cartService = inject(CartService);
  route = inject(ActivatedRoute);
  router = inject(Router);
  products$ = this.cartService.products$;
  item!: Item;
  constructor() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.products$.subscribe(p => {
      const found = p.find(i => i.id === id); 
      if (found) {
        this.item = found;
      }
    });
  }

  add(item: Item) {
    this.cartService.addToCart(item);
  }

  back() {
    this.router.navigate(['/']);
  }
}
