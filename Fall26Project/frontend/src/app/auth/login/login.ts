import { Component, inject, ChangeDetectorRef } from '@angular/core';
import { AuthService } from '../../services/auth-service';
import { Router, RouterLink } from '@angular/router';
import { UserLogin } from '../../models/user';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  imports: [FormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  private authService = inject(AuthService);
  private router = inject(Router);
  private changeDetector = inject(ChangeDetectorRef);

  username = '';
  password = '';
  errorMessage = '';

  onSubmit(form: UserLogin) {
    const user = {
      username: form.username,
      password: form.password,
    };

    this.authService.login(user).subscribe({
      next: (response) => {
        console.log('User logged in successfully:', response);
        window.location.href = '/events';
      },
      error: (error) => {
        console.error('Error logging in user:', error);
        this.errorMessage = 'Login failed. Please check your credentials and try again.';
        this.changeDetector.detectChanges()
      }
    })
  }
}
