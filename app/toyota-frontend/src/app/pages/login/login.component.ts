import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule
  ],
  templateUrl: './login.component.html'
  ,
  styleUrls: ['./login.component.css']
})
export class LoginComponent {

  form = {
    username: '',
    password: ''
  };

  loginError: string | null = null;

  constructor(private auth: AuthService, private router: Router) {}

  login() {
    this.loginError = null;

    if (!this.form.username.trim() || !this.form.password.trim()) {
      this.loginError = 'Veuillez remplir le nom d’utilisateur et le mot de passe.';
      return;
    }

    this.auth.login(this.form).subscribe({
      next: () => {
        this.router.navigate(['/dashboard']);
      },
      error: () => {
        this.loginError = 'Identifiants invalides. Veuillez réessayer.';
      }
    });
  }
}