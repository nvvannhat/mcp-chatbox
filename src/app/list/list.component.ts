import { Component, inject, OnDestroy, OnInit } from '@angular/core';
import { CartService, Item } from '../services/cart.service';
import { AsyncPipe, CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Subscription } from 'rxjs';
import { ChatComponent } from "../chat-box/chat-box/chat-box.component";

@Component({
  selector: 'app-list',
  imports: [CurrencyPipe, RouterLink, AsyncPipe, ChatComponent],
  templateUrl: './list.component.html',
  styleUrl: './list.component.css',
  standalone: true
})

export class ListComponent implements OnInit, OnDestroy {
  cartService = inject(CartService);
  products$ = this.cartService.products$;
  cartItemsCount = 0;
  chatVisible = false;
  private sub: Subscription | undefined;

  constructor() {

  }

  toggleChat() {
    this.chatVisible = !this.chatVisible;
  }

  ngOnInit() {
    this.sub = this.cartService.cart$.subscribe((cart) => {
      this.cartItemsCount = cart.map(i => i.quantity || 1).reduce((a, b) => a + b, 0);
    });
  }

  add(item: Item) {
    this.cartService.addToCart(item);
  }

  ngOnDestroy() {
    this.sub?.unsubscribe();
  }
}
