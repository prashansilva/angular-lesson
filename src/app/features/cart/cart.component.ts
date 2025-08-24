import {AfterViewInit, Component, ElementRef, OnInit, QueryList, ViewChild, ViewChildren} from '@angular/core';
import {CartService} from '../../core/cart.service';
import {CurrencyPipe, NgClass, NgForOf, NgIf} from '@angular/common';
import {CartItem} from '../../model/cart.model';

@Component({
  selector: 'app-cart',
  imports: [
    NgIf,
    NgForOf,
    NgClass,
    CurrencyPipe
  ],
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.scss'
})
export class CartComponent implements OnInit, AfterViewInit {
  cartItems: CartItem[] = [];
  total = 0;

  @ViewChildren('itemRef') itemElements!: QueryList<ElementRef>;
  @ViewChild('totalRef') totalElement!: ElementRef;

  constructor(private cartService: CartService) {}

  ngOnInit() {
    this.cartService.items$.subscribe(items => {
      this.cartItems = items;
      this.total = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
    });
  }

  ngAfterViewInit() {
    this.itemElements.forEach(el => {
      console.log('Cart item element:', el.nativeElement);
    });

    console.log('Total Element:', this.totalElement?.nativeElement?.textContent);
  }

  increase(item: CartItem) {
    this.cartService.addItem(item);
  }

  decrease(id: number) {
    this.cartService.decreaseItem(id);
  }

  remove(id: number) {
    this.cartService.removeItem(id);
  }
}
