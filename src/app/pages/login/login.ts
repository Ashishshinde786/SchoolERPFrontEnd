import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { ToastService } from '../../core/services/toast.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css'],
})
export class LoginComponent {
  private authService = inject(AuthService);
  private toast = inject(ToastService);
  private router = inject(Router);

  email = '';
  password = '';

  login(): void {
    if (!this.email || !this.password) {
      this.toast.warning('Please enter email and password');
      return;
    }
    this.authService.login({ email: this.email, password: this.password }).subscribe({
      next: (response) => {
        if (response.success) {
          this.toast.success('Login successful');
          this.router.navigate(['/dashboard']);
        } else {
          this.toast.error(response.message || 'Login failed');
        }
      },
      error: () => this.toast.error('Invalid credentials. Please try again.'),
    });
  }
}
