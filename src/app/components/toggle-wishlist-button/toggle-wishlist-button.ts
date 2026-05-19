import { Component, computed, inject, input } from '@angular/core';
import { initialEcommerceState } from '../../store/ecommerce-store';
import { Product } from '../../models/product';
import { MatIcon } from '@angular/material/icon';
import { MatIconButton } from "@angular/material/button";

@Component({
  selector: 'app-toggle-wishlist-button',
  imports: [MatIcon, MatIconButton],
  templateUrl: './toggle-wishlist-button.html',
  styleUrl: './toggle-wishlist-button.scss',
})
export class ToggleWishlistButton {
  product = input.required<Product>()
  store = inject(initialEcommerceState)

  //verificar se o produto esta no wishlidtItem
  isInWishlist = computed(() => this.store.wishlistItems().find(item => item.id === this.product().id))

  toggleWishlist(product: Product) {
    if (this.isInWishlist()) {
      //remover da lista
      this.store.removeFromWishlist(product)
    } else {
      //adicionar a lista
      this.store.addToWishlist(product)
    }
  }
}
