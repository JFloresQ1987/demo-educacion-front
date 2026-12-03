import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class AuthService {
  getUserId(): string {
    // JWT, sessionStorage, signal, etc.
    return 'Admin';
  }
}
