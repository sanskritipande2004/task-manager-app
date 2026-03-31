import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../services/auth.service';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, CommonModule, RouterModule],
  template: `
    <div class="auth-wrapper">
  <div class="glass-card auth-card">

    <h2>Welcome Back 👋</h2>
    <p class="subtitle">Login to manage your tasks</p>

    <input type="email" [(ngModel)]="email" placeholder="Email" />
    <input type="password" [(ngModel)]="password" placeholder="Password" />

    <button (click)="login()">Login</button>

    <p class="link-text">
      Don’t have an account?
      <a routerLink="/signup">Create one</a>
    </p>

  </div>
</div>
  `,
  styles: [`
    .auth-wrapper {
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
}

/* Card */
.auth-card {
  width: 360px;
  padding: 35px 30px;
  border-radius: 16px;

  background: rgba(255, 255, 255, 0.15);
  backdrop-filter: blur(18px);

  box-shadow: 0 10px 40px rgba(0,0,0,0.3);

  text-align: center;
  animation: fadeIn 0.6s ease;
}

/* Title */
.auth-card h2 {
  color: #ffffff;
  margin-bottom: 5px;
}

.subtitle {
  color: #e0e0e0;
  font-size: 14px;
  margin-bottom: 20px;
}

/* Inputs */
input {
  width: 100%;
  padding: 12px;
  margin-bottom: 15px;

  border-radius: 10px;
  border: none;

  background: rgba(255,255,255,0.9);
  color: #333;

  font-size: 14px;
  outline: none;
}

/* Button */
button {
  width: 100%;
  padding: 12px;
  margin-top: 5px;

  border-radius: 10px;
  border: none;

  background: linear-gradient(135deg, #667eea, #764ba2);
  color: white;

  font-weight: 600;
  cursor: pointer;
  transition: 0.3s;
}

button:hover {
  transform: translateY(-2px);
  opacity: 0.95;
}

/* Links */
.link-text {
  margin-top: 18px;
  color: #ddd;
  font-size: 14px;
}

a {
  color: #ffffff;
  font-weight: 600;
  text-decoration: none;
}

/* Animation */
@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(25px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
  `]
})
export class LoginComponent {

  email = '';
  password = '';

  constructor(private auth: AuthService, private router: Router) {}

  login() {

    if (!this.email || !this.password) {
      alert('Please enter email and password');
      return;
    }

    this.auth.login({
      email: this.email,
      password: this.password
    }).subscribe({
      next: (res) => {
        this.auth.saveToken(res.token);
        alert('Login successful ✅');

        // 🔥 Redirect to dashboard
        this.router.navigate(['/tasks']);
      },
      error: () => {
        alert('Invalid credentials ❌');
      }
    });
  }
}