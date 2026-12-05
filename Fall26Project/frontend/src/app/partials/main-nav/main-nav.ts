import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth-service';

@Component({
  selector: 'app-main-nav',
  imports: [RouterLink],
  templateUrl: './main-nav.html',
  styleUrl: './main-nav.css',
})
export class MainNav implements OnInit {
  private authService = inject(AuthService);
  private router = inject(Router);
  private changeDetector = inject(ChangeDetectorRef);

  isAuth = false;
  username = '';

  ngOnInit() {
    console.log('MainNav component initialized');
    this.checkUserAuth();
  }

  checkUserAuth() {
    this.authService.checkPassportAuth().subscribe({
      next: (response) => {
        console.log('User is authenticated:', response);
        this.isAuth = true;
        this.username = response.user.username;

        /* 
          Check if there are any changes. This is only implemented because Angular invokes the NG0100 error in the console,
          in which it states that the condition of an expression ('isAuth') has suddenly changed
          after it was checked. This, in turn with not allowing the browser to cache the authentication responses
          from the backend, ensures that the correct elements persist.
 
          https://angular.io/errors/NG0100
          https://v17.angular.io/api/core/ChangeDetectorRef 
          https://stackoverflow.com/questions/66819852/when-to-use-changedetectorref-angular
        */
        this.changeDetector.detectChanges();
      },
      error: (error) => {
        console.error('Error checking user authentication:', error);
        console.log('User is not authenticated');
        this.isAuth = false;
        this.changeDetector.detectChanges();
      }
    });
  }
  
  logout() {
    this.authService.logout().subscribe({
      next: (response) => {
        console.log('User logged out successfully:', response);
        this.router.navigate(['/auth/login']);
        this.isAuth = false;
      },
      error: (error) => {
        console.error('Error logging out user:', error);
      }
    });
  }
}
