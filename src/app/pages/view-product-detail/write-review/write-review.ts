import { Component, inject, signal } from '@angular/core';
import { ViewPanel } from "../../../directives/view-panel";
import { MatFormFieldModule } from "@angular/material/form-field";
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from "@angular/forms";
import {  MatSelectModule } from "@angular/material/select";
import { MatButtonModule } from "@angular/material/button";
import { OptionItem } from '../../../models/option-item';
import { initialEcommerceState } from '../../../store/ecommerce-store';
import { MatInputModule } from '@angular/material/input';
import { AddReviewParms } from '../../../models/user-review';

@Component({
  selector: 'app-write-review',
  imports: [ ViewPanel, ReactiveFormsModule, MatFormFieldModule,  MatInputModule,  MatSelectModule,  MatButtonModule],
  templateUrl: './write-review.html',
  styleUrl: './write-review.scss',
  host:{
    class: 'block'
  }
})
export class WriteReview {
  store = inject(initialEcommerceState);
  fb = inject(NonNullableFormBuilder);

  ratingOptions = signal<OptionItem[]>([
    {label: '5 Starts - Excellent', value: 5},
    {label: '4 Starts - Good', value: 4},
    {label: '3 Starts - Average', value: 3},
    {label: '2 Starts - Poor', value: 2},
    {label: '1 Start - Terrible', value: 1},
  ])

  reviewForm = this.fb.group({
    title: ['', Validators.required],
    comment: ['', Validators.required],
    rating: [5, Validators.required],
  })


  saveReview(){
    if(!this.reviewForm.valid){
      this.reviewForm.markAllAsTouched();
      return;
    }
    const {title, comment, rating} = this.reviewForm.value;
    this.store.addReview({title, comment, rating} as AddReviewParms)
  }
}



