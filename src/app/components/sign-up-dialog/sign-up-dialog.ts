import { Component, inject } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatIconButton, MatButton } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogClose, MatDialogRef, MatDialog } from '@angular/material/dialog';
import { MatFormField, MatPrefix } from '@angular/material/form-field';
import { MatIcon } from '@angular/material/icon';
import { MatInput } from '@angular/material/input';
import { initialEcommerceState } from '../../store/ecommerce-store';
import { SingUpParams } from '../../models/user';
import { SignInDialog } from '../sign-in-dialog/sign-in-dialog';

@Component({
  selector: 'app-sign-up-dialog',
  imports: [MatIconButton, MatIcon, MatDialogClose, MatFormField, MatInput, MatPrefix, MatButton, ReactiveFormsModule],
  templateUrl: './sign-up-dialog.html',
  styleUrl: './sign-up-dialog.scss',
})
export class SignUpDialog {
  store = inject(initialEcommerceState);
  dialogRef = inject(MatDialogRef);
  data = inject<{ checkout: boolean }>(MAT_DIALOG_DATA);
  matDialog = inject(MatDialog);

  fb = inject(NonNullableFormBuilder);
  signUpForm = this.fb.group({
    name: ['Hugo Almeida', Validators.required],
    email: ['hugo.undb@gmail.com', Validators.required],
    password: ['hugo@1234', Validators.required],
    confirmPassword: ['hugo@1234', Validators.required]
  })



  signUp() {

    if (!this.signUpForm.valid) {
      this.signUpForm.markAllAsTouched();
      return
    }

    const { name, email, password } = this.signUpForm.value;
    this.store.signUp({ name, email, password, dialogId: this.dialogRef.id, checkout: this.data?.checkout } as SingUpParams)
  }

  openSignInDialog(){
    this.dialogRef.close();
    this.matDialog.open(SignInDialog, {
      disableClose: true,
      data: {
        checkout: this.data?.checkout
      }
    })
  }

}
