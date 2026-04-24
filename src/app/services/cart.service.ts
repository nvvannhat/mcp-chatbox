// cart.service.ts
import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export interface Item {
  id: number;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
  quantity?: number;
  errorMsg?: string;
}

@Injectable({ providedIn: 'root' })
export class CartService {
  private cart: Item[] = [];
  cart$ = new BehaviorSubject<Item[]>(this.cart);

  addToCart(item: Item) {
    const existingItem = this.cart$.value.find(i => i.id === item.id);
    if (existingItem) {
      const updatedCart = this.cart$.value.map(i => i.id === item.id ? { ...i, quantity: (i.quantity || 1) + 1 } : i);
      this.cart$.next(updatedCart);
    } else {
      this.cart$.next([...this.cart$.value, { ...item, quantity: 1 }]);
    }
  }

  getAll() {
    return this.cart$.value;
  }

  clear() {
    this.cart = [];
    this.cart$.next(this.cart);
  }

  total() {
    return this.cart$.value.reduce((sum, i) => sum + (i.price * (i.quantity || 1)), 0);
  }

  // Product methods
  private productsSource = new BehaviorSubject<Item[]>([
    { id: 2, name: 'food B', description: 'Another food', price: 15, imageUrl: 'assets/2.png' },
    { id: 3, name: 'food C', description: 'Yet another food', price: 20, imageUrl: 'assets/3.png' },
    { id: 4, name: 'food D', description: 'Yet another food', price: 10, imageUrl: 'assets/4.png' },
    { id: 5, name: 'food E', description: 'Yet another food', price: 22, imageUrl: 'assets/5.png' },
    { id: 6, name: 'food F', description: 'Yet another food', price: 23, imageUrl: 'assets/6.png' },
    { id: 7, name: 'food G', description: 'Yet another food', price: 24, imageUrl: 'assets/7.png' },
    { id: 8, name: 'food H', description: 'Yet another food', price: 25, imageUrl: 'assets/8.png' },
    { id: 9, name: 'food I', description: 'Yet another food', price: 50, imageUrl: 'assets/9.png' },
    { id: 10, name: 'food J', description: 'Yet another food', price: 30, imageUrl: 'assets/10.png' },
    { id: 11, name: 'food K', description: 'Yet another food', price: 30, imageUrl: 'assets/11.png' },
    { id: 12, name: 'food L', description: 'Yet another food', price: 40, imageUrl: 'assets/12.png' },
    { id: 13, name: 'food M', description: 'Yet another food', price: 40, imageUrl: 'assets/13.png' },
    { id: 14, name: 'food N', description: 'Yet another food', price: 42, imageUrl: 'assets/14.png' },
    { id: 15, name: 'food O', description: 'Yet another food', price: 33, imageUrl: 'assets/15.png' },
    { id: 16, name: 'food P', description: 'Yet another food', price: 34, imageUrl: 'assets/16.png' },

  ]);

  products$ = this.productsSource.asObservable();

  addProduct(product: Item) {
    const current = this.productsSource.value;
    product.id = current.length + 1;
    this.productsSource.next([...current, product]);
  }

}