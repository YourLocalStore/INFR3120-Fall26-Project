import { Component, inject, ChangeDetectorRef } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth-service';
import { User } from '../../models/user';

@Component({
  selector: 'app-register',
  imports: [FormsModule, RouterLink],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {
  private authService = inject(AuthService);
  private router = inject(Router);
  private changeDetector = inject(ChangeDetectorRef);

  // This needs to be initialized to empty strings, otherwise the form will not work properly
  username = '';
  displayName = '';
  email = '';
  password = '';
  errorMessage = '';

  onSubmit(form: User) {
    const user = {
      username: form.username,
      password: form.password,
      email: form.email,
      displayName: form.displayName,
    };

    /* 
      Calls the authService.register() method to send a POST request to the backend for user registration.
      It uses subscribe to listen and observe the responses from the backend.
      https://v17.angular.io/guide/observables
    */
    this.authService.register(user).subscribe({
      next: (response) => {
        console.log('User registered successfully:', response);
        this.router.navigate(['/auth/login']);
      },
      error: (error) => {
        console.error('Error registering user:', error);
        this.errorMessage = 'Registration failed. The user already exists!';
        this.changeDetector.detectChanges()
      }
    });
  }
}