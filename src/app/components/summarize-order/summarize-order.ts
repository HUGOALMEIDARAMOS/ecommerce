import { Component, computed, inject } from '@angular/core';
import { initialEcommerceState } from '../../store/ecommerce-store';
import { ViewPanel } from '../../directives/view-panel';

@Component({
  selector: 'app-summarize-order',
  imports: [ViewPanel],
  templateUrl: './summarize-order.html',
  styleUrl: './summarize-order.scss',
})
export class SummarizeOrder {
  store = inject(initialEcommerceState)
  subtotal = computed(() => Math.round(this.store.cartItems().reduce((total, item) => total + (item.product.price * item.quantity), 0)))
  taxa = computed(() => Math.round(this.subtotal() * 0.1)) // Exemplo de taxa de 10%
  total = computed(() => this.subtotal() - this.taxa())
}





