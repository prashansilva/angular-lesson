import { Injectable } from '@angular/core';
import {BehaviorSubject} from 'rxjs';
import {CartItem} from '../model/cart.model';

@Injectable({
  providedIn: 'root'
})
export class CartService {

  constructor() { }

  private itemsSubject = new BehaviorSubject<CartItem[]>([]);
  items$ = this.itemsSubject.asObservable();

  addItem(item: Omit<CartItem, 'quantity'>) {
    const current = this.itemsSubject.value;
    const existingItem = current.find(i => i.id === item.id);

    if (existingItem) {
      existingItem.quantity++;
      this.itemsSubject.next([...current]);
    } else {
      this.itemsSubject.next([...current, { ...item, quantity: 1 }]);
    }
  }

  decreaseItem(id: number) {
    const updated = this.itemsSubject.value.map(item =>
      item.id === id ? { ...item, quantity: item.quantity - 1 } : item
    ).filter(item => item.quantity > 0);

    this.itemsSubject.next(updated);
  }

  removeItem(id: number) {
    this.itemsSubject.next(this.itemsSubject.value.filter(item => item.id !== id));
  }

  getTotal(): number {
    return this.itemsSubject.value.reduce((sum, item) => sum + item.price * item.quantity, 0);
  }
}
