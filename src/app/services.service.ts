import { Injectable } from '@angular/core';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  constructor(private router: Router) {}

  login(username: string, password: string) {
    if (username === 'admin' && password === '1234') {
      const fakeJWT = 'dummy.jwt.token';
      localStorage.setItem('token', fakeJWT);
      this.router.navigate(['/dashboard']);
    } else {
      alert('Invalid credentials');
    }
  }

  logout() {
    localStorage.removeItem('token');
    this.router.navigate(['/']);
  }

  isAuthenticated(): boolean {
    return !!localStorage.getItem('token');
  }
}
