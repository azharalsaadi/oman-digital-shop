import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Cart } from '../models/cart.model';
import { Product } from '../models/product.model';


@Injectable({ providedIn: 'root' })
export class CartService {
  private cartSubject = new BehaviorSubject<Cart>(this.loadCart());
  cart$ = this.cartSubject.asObservable();

  addToCart(product: Product, quantity: number = 1): void {
    const cart = this.cartSubject.value;
    const existing = cart.items.find(i => i.product.id === product.id);

    if (existing) existing.quantity += quantity;
    else cart.items.push({ product, quantity });

    this.updateCart(cart);
  }

  removeFromCart(productId: number): void {
    const cart = this.cartSubject.value;
    cart.items = cart.items.filter(i => i.product.id !== productId);
    this.updateCart(cart);
  }

  updateQuantity(productId: number, quantity: number): void {
    const cart = this.cartSubject.value;
    const item = cart.items.find(i => i.product.id === productId);
    if (!item) return;

    item.quantity = quantity;
    if (quantity <= 0) {
      cart.items = cart.items.filter(i => i.product.id !== productId);
    }
    this.updateCart(cart);
  }

  clearCart(): void {
    const empty: Cart = { items: [], totalItems: 0, totalPrice: 0 };
    localStorage.removeItem('cart');
    this.cartSubject.next(empty);
  }

  private updateCart(cart: Cart): void {
    cart.totalItems = cart.items.reduce((sum, i) => sum + i.quantity, 0);
    cart.totalPrice = cart.items.reduce((sum, i) => sum + i.product.price * i.quantity, 0);
    localStorage.setItem('cart', JSON.stringify(cart));
    this.cartSubject.next(cart);
  }

  private loadCart(): Cart {
    const raw = localStorage.getItem('cart');
    return raw ? JSON.parse(raw) : { items: [], totalItems: 0, totalPrice: 0 };
  }
}
