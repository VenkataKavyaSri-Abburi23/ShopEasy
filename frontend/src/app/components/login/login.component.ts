import { Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { UserService } from '../../services/user.service';

@Component({
  selector: 'app-login', standalone: true, imports: [ReactiveFormsModule],
  templateUrl: './login.component.html'
})
export class LoginComponent {
  error = '';
  form;

  constructor(private fb: FormBuilder, private us: UserService, private router: Router) {
    this.form = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required]
    });
  }

  onSubmit() {
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    const { email, password } = this.form.value;
    this.us.loginUser(email!, password!).subscribe({
      next: user => this.router.navigate([user.role === 'ADMIN' ? '/admin' : '/user']),
      error: () => this.error = 'Invalid email or password'
    });
  }
}