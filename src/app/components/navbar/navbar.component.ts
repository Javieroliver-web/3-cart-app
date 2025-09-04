import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CartItem } from '../../Models/cartitem';

@Component({
  selector: 'navbar',
  imports: [],
  templateUrl: './navbar.component.html'
})
export class NavbarComponent {


  @Input() items: CartItem[] = [];

  @Output() openEventEmitter = new EventEmitter();

  openCart(): void {
    this.openEventEmitter.emit();
  }
  }

