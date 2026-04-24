import { Component, inject, signal } from '@angular/core';
import { CartService, Item } from '../services/cart.service';
import { AsyncPipe, CurrencyPipe } from '@angular/common';
import { RouterLink } from "@angular/router";
import { FormsModule } from '@angular/forms';


@Component({
  selector: 'app-cart-details.component',
  imports: [CurrencyPipe, RouterLink, FormsModule],
  standalone: true,
  templateUrl: './cart-details.component.html',
  styleUrl: './cart-details.component.css'})
export class CartDetailsComponent {
  cart = signal<Item[]>([]);
  total: number;
  hasError = signal(false);

  currentStep = 'cart'; // or 'shipping'
  cartService = inject(CartService);
  constructor() {
    this.cart.set(this.cartService.getAll());
    this.total = this.cartService.total();
  }


  goToShipping() {
    this.currentStep = 'shipping';
  }

  backToCart() {
    this.currentStep = 'cart';
  }

  checkout() {
    alert('Proceeding to payment...');
    this.cartService.clear();
  }

  decreaseQuantity(item: Item) {
    let updatedCart: Item[];
    const existingItem = this.cart().find(i => i.id === item.id);
    if (existingItem && existingItem.quantity && existingItem.quantity > 1) {
      updatedCart = this.cart().map(i => i.id === item.id ? { ...i, quantity: i.quantity! - 1, errorMsg: '' } : i);
      this.cartService['cart$'].next(updatedCart);
    } else {
      updatedCart = this.cart().filter(i => i.id !== item.id);
      this.cartService['cart$'].next(updatedCart);
    }
    this.updateCart(updatedCart);
  }

  quantityChanged(id: number, event: any) {
    const newQuantity = Number(event.target.value);

    if (newQuantity < 1) {
      const updatedCart = this.cart().map(i => i.id === id ? { ...i, quantity: newQuantity, errorMsg: 'Quantity must be at least 1' } : i);
      this.cartService['cart$'].next(updatedCart);
      this.cart.set(this.cartService.getAll());
      this.hasError.set(true);
      return;
    }

    const updatedCart = this.cart().map(i => i.id === id ? { ...i, quantity: newQuantity, errorMsg: '' } : i);
    this.updateCart(updatedCart);
  }

  increaseQuantity(item: Item) {
    const updatedCart = this.cart().map(i => i.id === item.id ? { ...i, quantity: (i.quantity || 0) + 1, errorMsg: '' } : i);
    this.updateCart(updatedCart);
  }

  removeItem(item: Item) {
    const updatedCart = this.cart().filter(i => i.id !== item.id);
    this.updateCart(updatedCart);
  }

  clearCart() {
    this.cartService.clear();
    this.cart.set([]);
    this.total = 0;
    this.hasError.set(false);
  }

  updateCart(updatedCart: Item[]) {
    this.cartService.cart$.next(updatedCart);
    this.cart.set(this.cartService.getAll());
    this.total = this.cartService.total();
    this.hasError.set(false);
  }
}
