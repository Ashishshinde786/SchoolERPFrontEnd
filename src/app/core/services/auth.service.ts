import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { environment } from '../../../environments/environment';
import { LoginRequest, LoginResponse, RegisterRequest, ApiResponse } from '../models/models';

interface StoredUser {
  userId: number;
  username: string;
  email: string;
  role: string;
  institutionId: number;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly base = `${environment.services.auth}/api/auth`;
  private readonly storageKey = 'erp_user';

  constructor(private http: HttpClient) {}

  login(req: LoginRequest): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${this.base}/login`, req).pipe(
      tap((res) => {
        if (res?.success) {
          const user: StoredUser = {
            userId: res.userId,
            username: res.username,
            email: res.email,
            role: res.role,
            institutionId: res.institutionId,
          };
          localStorage.setItem(this.storageKey, JSON.stringify(user));
        }
      }),
    );
  }

  register(req: RegisterRequest): Observable<ApiResponse<any>> {
    return this.http.post<ApiResponse<any>>(`${this.base}/register`, req);
  }

  logout(): void {
    localStorage.removeItem(this.storageKey);
    window.location.href = '/login';
  }

  isLoggedIn(): boolean {
    return !!localStorage.getItem(this.storageKey);
  }

  getUser(): StoredUser | null {
    const data = localStorage.getItem(this.storageKey);
    return data ? JSON.parse(data) : null;
  }
}
