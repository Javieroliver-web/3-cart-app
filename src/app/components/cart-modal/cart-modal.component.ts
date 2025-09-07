import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CartComponent } from '../cart/cart.component';
import { CartItem } from '../../Models/cartitem';

@Component({
  selector: 'cart-modal',
  standalone: true,
  imports: [CartComponent],
  templateUrl: './cart-modal.component.html'
})
export class CartModalComponent {

  @Input() items: CartItem[] = [];
  @Input() total = 0;

  @Output() idProductEmitter = new EventEmitter();

  @Output() closeopenEventEmitter = new EventEmitter();

  CloseCart(): void {
    this.closeopenEventEmitter.emit();
  }

  onDeleteCart(id: number) {
    this.idProductEmitter.emit(id);
  }
}
