import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, RouterOutlet],
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.scss'
})
export class CartComponent implements OnInit {

  cartItems: any[] = [];

  ngOnInit(): void {
    this.loadCart();
  }

  /* =====================
     Load cart from storage
  ====================== */
  loadCart() {
    this.cartItems = JSON.parse(localStorage.getItem('cart') || '[]');
  }

  /* =====================
     Increase quantity
  ====================== */
  increase(item: any) {
    item.quantity += 1;
    this.saveCart();
  }

  /* =====================
     Decrease quantity
  ====================== */
  decrease(item: any) {
    if (item.quantity > 1) {
      item.quantity -= 1;
    } else {
      this.remove(item);
    }
    this.saveCart();
  }

  /* =====================
     Remove item completely
  ====================== */
  remove(item: any) {
    this.cartItems = this.cartItems.filter(
      cartItem => cartItem.id !== item.id
    );
    this.saveCart();
  }

  /* =====================
     Calculate total price
  ====================== */
  getTotal(): number {
    return this.cartItems.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );
  }

  /* =====================
     Persist cart
  ====================== */
  saveCart() {
    localStorage.setItem('cart', JSON.stringify(this.cartItems));
  }
}
