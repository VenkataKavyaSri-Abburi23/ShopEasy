import { Component } from '@angular/core';
import { AbstractControl, FormBuilder, ReactiveFormsModule, ValidationErrors, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { UserService } from '../../services/user.service';

function passwordMatch(g: AbstractControl): ValidationErrors | null {
  return g.get('password')?.value === g.get('confirmPassword')?.value ? null : { mismatch: true };
}

@Component({
  selector: 'app-register', standalone: true, imports: [ReactiveFormsModule],
  templateUrl: './register.component.html'
})
export class RegisterComponent {
  message = ''; error = '';
  form;

  constructor(private fb: FormBuilder, private us: UserService, private router: Router) {
    this.form = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      confirmPassword: ['', Validators.required]
    }, { validators: passwordMatch });
  }

  get f() { return this.form.controls; }

  onSubmit() {
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    const { name, email, password } = this.form.value;
    this.us.registerUser({ name: name!, email: email!, password: password! }).subscribe({
      next: () => { this.message = 'Registered successfully! Redirecting...'; setTimeout(() => this.router.navigate(['/login']), 1200); },
      error: e => this.error = e.error?.message || 'Registration failed'
    });
  }
}