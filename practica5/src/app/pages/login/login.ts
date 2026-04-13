import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth-service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {
  private fb = inject(FormBuilder);
  private auth = inject(AuthService);
  private router = inject(Router);

  form = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]]
  });

  loginError = false;
  hidePassword = true;

  onSubmit() {
    if (this.form.invalid) {
      this.form.markAllAsDirty();
      return;
    }
    const { email, password } = this.form.getRawValue();
    const valido = this.auth.login(email!, password!);
    if (valido) {
      this.router.navigateByUrl('/home');
    } else {
      this.loginError = true;
    }
  }

  onInputChange() {
    this.loginError = false;
  }

  togglePasswordVisibility() {
    this.hidePassword = !this.hidePassword;
  }
}