import { Injectable, signal } from '@angular/core';

export interface AuthUser {
  id: number;
  email: string;
  fullName: string;
  role: string;
}

interface AuthCredentials {
  email: string;
  password: string;
}

interface AuthAccount {
  credentials: AuthCredentials;
  user: AuthUser;
}

const TOKEN_KEY = 'cintdel_token';
const USER_KEY = 'cintdel_user';

const USERS: AuthAccount[] = [
  {
    credentials: {
      email: 'admin@cintdel.edu.pe',
      password: 'pass123',
    },
    user: {
      id: 1,
      email: 'admin@cintdel.edu.pe',
      fullName: 'Administrador del Sistema',
      role: 'ADMIN',
    },
  },
  {
    credentials: {
      email: 'secretaria@cintdel.edu.pe',
      password: 'pass123',
    },
    user: {
      id: 2,
      email: 'secretaria@cintdel.edu.pe',
      fullName: 'Secretaria CINTDEL',
      role: 'SECRETARIA',
    },
  },
  {
    credentials: {
      email: 'docente@cintdel.edu.pe',
      password: 'pass123',
    },
    user: {
      id: 2,
      email: 'docente@cintdel.edu.pe',
      fullName: 'Docente CINTDEL',
      role: 'DOCENTE',
    },
  },
  {
    credentials: {
      email: 'estudiante@cintdel.edu.pe',
      password: 'pass123',
    },
    user: {
      id: 2,
      email: 'estudiante@cintdel.edu.pe',
      fullName: 'Estudiante CINTDEL',
      role: 'ESTUDIANTE',
    },
  },
];

@Injectable({
  providedIn: 'root',
})
export class AuthFacade {
  private readonly userState = signal<AuthUser | null>(null);

  readonly currentUser = this.userState.asReadonly();

  login(email: string, password: string): boolean {
    const normalizedEmail = email.trim().toLowerCase();

    const account = USERS.find(
      ({ credentials }) =>
        credentials.email === normalizedEmail && credentials.password === password,
    );

    if (!account) {
      return false;
    }

    const token = `cintdel-demo-${account.user.id}`;

    localStorage.setItem(TOKEN_KEY, token);
    localStorage.setItem(USER_KEY, JSON.stringify(account.user));

    this.userState.set(account.user);

    return true;
  }

  isAuthenticated(): boolean {
    return !!localStorage.getItem(TOKEN_KEY);
  }

  async initSession(): Promise<void> {
    const token = localStorage.getItem(TOKEN_KEY);
    const storedUser = localStorage.getItem(USER_KEY);

    if (!token || !storedUser) {
      this.clearSession();
      return;
    }

    try {
      const user = JSON.parse(storedUser) as AuthUser;

      if (!user.id || !user.email || !user.role) {
        this.clearSession();
        return;
      }

      this.userState.set(user);
    } catch {
      this.clearSession();
    }
  }

  isLogged(): boolean {
    return this.userState() !== null;
  }

  logout(): void {
    this.clearSession();
  }

  private clearSession(): void {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
    this.userState.set(null);
  }
}
