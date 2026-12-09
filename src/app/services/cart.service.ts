import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { CartItem } from '../interfaces/cart-item';
import { Product } from '../interfaces/product';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private cartItemsSubject = new BehaviorSubject<CartItem[]>([]);
  cartItems$ = this.cartItemsSubject.asObservable();

  getCurrentItems(): CartItem[] {
    return this.cartItemsSubject.getValue();
  }

  addToCart(product: Product, quantity: number = 1): void {
    const currentItems = this.getCurrentItems();
    const itemIndex = currentItems.findIndex((item) => item.product.id === product.id);

    if (itemIndex >= 0) {
      currentItems[itemIndex].quantity += quantity;
    } else {
      currentItems.push({ product, quantity });
    }

    this.cartItemsSubject.next(currentItems);
  }
}
