import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { authResponse, User } from '../models/user';
import { UserLogin } from '../models/user';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private http = inject(HttpClient);
  private apiUrl = 'https://infr3120-campus-frontend.onrender.com';

  register(user: User) {
    return this.http.post(this.apiUrl + '/users/register', {
      username: user.username,
      password: user.password,
      email: user.email,
      displayName: user.displayName}, { 
        withCredentials: true // This needs to be sent so that Passport can initialize the session
      }
    );
  }

  login(user: UserLogin) {
    return this.http.post(this.apiUrl + '/users/login', {
      username: user.username,
      password: user.password,
    }, {
      withCredentials: true
    });
  }

  logout() {
    return this.http.post(this.apiUrl + '/users/logout', 
    {}, { 
      withCredentials: true 
    });
  }

  checkPassportAuth(){
    return this.http.get<authResponse>(this.apiUrl + '/users/checkAuth', { 
      withCredentials: true 
    });
  }
}
