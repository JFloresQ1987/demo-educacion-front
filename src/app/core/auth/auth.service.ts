import { Injectable, inject, signal, computed } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
// import { jwtDecode } from 'jwt-decode';
import { BaseApiService } from '../services/base-api.service';
// import { API_CONFIG } from '../tokens/api-url.token';
import { Observable } from 'rxjs';

interface LoginRequest {
  username: string;
  password: string;
}

interface LoginResponse {
  success: boolean;
  message: string;
  token: string;
}

@Injectable({ providedIn: 'root' })
export class AuthService extends BaseApiService {
  // private readonly http = inject(HttpClient);
  private readonly router = inject(Router);

  private readonly resource = 'auth';

  // // constructor() {
  // //   const http = inject(HttpClient);
  // //   // const config = inject(API_CONFIG);

  // //   super(http, config.dev);
  // // }

  // // getUsuario(documentoIdentidad: string): Observable<ApiResponse<UsuarioDto>> {
  // //   return this.get<ApiResponse<UsuarioDto>>(
  // //     `${this.resource}/usuarios/detalle/${documentoIdentidad}/SGPS`,
  // //   );
  // // }

  private readonly _token = signal<string | null>(localStorage.getItem('token'));

  // token = this._token.asReadonly();

  // // 🔥 PAYLOAD DECODIFICADO
  // private readonly _payload = computed(() => {
  //   const token = this._token();
  //   if (!token) return null;

  //   try {
  //     return jwtDecode<any>(token);
  //   } catch {
  //     return null;
  //   }
  // });

  // payload = this._payload;

  login(dto: LoginRequest): Observable<LoginResponse> {
    return this.post<LoginResponse, LoginRequest>(`${this.resource}/token`, dto);
  }

  saveToken(token: string) {
    localStorage.setItem('token', token);
    this._token.set(token);
  }

  logout() {
    localStorage.removeItem('token');
    this._token.set(null);
    this.router.navigate(['/auth/login']);
  }

  getToken(): string | null {
    return this._token();
  }

  isAuthenticated(): boolean {
    return !!this._token();
  }

  getUserDni(): string {
    // return this._payload()?.sub || '';
    return '12345678';
  }
}
