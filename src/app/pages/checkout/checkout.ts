import { Component, inject } from '@angular/core';
import { ShippingForm } from "./shipping-form/shipping-form";
import { PymentForm } from "./pyment-form/pyment-form";
import { SummarizeOrder } from "../../components/summarize-order/summarize-order";
import { initialEcommerceState } from '../../store/ecommerce-store';
import { MatButton } from '@angular/material/button';
import { BackButton } from "../../components/back-button/back-button";

@Component({
  selector: 'app-checkout',
  imports: [MatButton, ShippingForm, PymentForm, SummarizeOrder, BackButton],
  templateUrl: './checkout.html',
  styleUrl: './checkout.scss',
})
export default class Checkout {
  store = inject(initialEcommerceState);
}
