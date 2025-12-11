import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, tap } from 'rxjs';
import { Router } from '@angular/router';
import { LoginRequest, LoginResponse, User, UserRole } from '../models/user.model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly API_URL = 'http://localhost:3000';
  private readonly TOKEN_KEY = 'auth_token';
  private readonly USER_KEY = 'current_user';

  private currentUserSubject = new BehaviorSubject<User | null>(null);
  public currentUser$ = this.currentUserSubject.asObservable();

  private isAuthenticatedSubject = new BehaviorSubject<boolean>(false);
  public isAuthenticated$ = this.isAuthenticatedSubject.asObservable();

  constructor(
    private http: HttpClient,
    private router: Router
  ) {
    // Initialize auth state from localStorage on app start
    const storedUser = this.getStoredUser();
    const hasToken = this.hasToken();
    
    if (storedUser && hasToken) {
      console.log('Constructor - Initializing with stored user:', storedUser);
      this.currentUserSubject.next(storedUser);
      this.isAuthenticatedSubject.next(true);
    }
  }

  login(credentials: LoginRequest): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${this.API_URL}/auth/login`, credentials)
      .pipe(
        tap((response: LoginResponse) => {
          console.log('Login response:', response);
          if (response.success && response.token && response.user) {
            // Immediately set auth data synchronously
            localStorage.setItem(this.TOKEN_KEY, response.token);
            localStorage.setItem(this.USER_KEY, JSON.stringify(response.user));
            this.currentUserSubject.next(response.user);
            this.isAuthenticatedSubject.next(true);
            console.log('Auth data set immediately. User:', response.user.email, 'Role:', response.user.role);
          }
        })
      );
  }

  register(data: any): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${this.API_URL}/auth/register`, data)
      .pipe(
        tap((response: LoginResponse) => {
          if (response.success && response.token && response.user) {
            this.setAuthData(response.token, response.user);
          }
        })
      );
  }

  /**
   * Check if user is logged in
   * @returns boolean indicating if user is authenticated
   */
  isLoggedIn(): boolean {
    const token = this.getToken();
    return !!token && token.length > 0;
  }

  /**
   * Get current user's role
   * @returns UserRole or null if not logged in
   */
  getRole(): UserRole | null {
    const user = this.getCurrentUser();
    console.log('getRole - Current user:', user);
    console.log('getRole - User role:', user?.role);
    return user ? user.role : null;
  }

  /**
   * Logout user and clear all auth data
   */
  logout(): void {
    console.log('Logging out user');
    localStorage.removeItem(this.TOKEN_KEY);
    localStorage.removeItem(this.USER_KEY);
    localStorage.clear(); // Clear all localStorage to prevent stale data
    this.currentUserSubject.next(null);
    this.isAuthenticatedSubject.next(false);
    this.router.navigate(['/auth/login']);
  }

  /**
   * Get JWT token from localStorage
   * @returns JWT token string or null
   */
  getToken(): string | null {
    return localStorage.getItem(this.TOKEN_KEY);
  }

  /**
   * Get current user object
   * @returns User object or null
   */
  getCurrentUser(): User | null {
    // Always read from localStorage to ensure consistency
    const storedUser = this.getStoredUser();
    if (storedUser && this.currentUserSubject.value?.id !== storedUser.id) {
      console.log('getCurrentUser - Syncing BehaviorSubject with localStorage');
      this.currentUserSubject.next(storedUser);
    }
    return storedUser;
  }

  private setAuthData(token: string, user: User): void {
    localStorage.setItem(this.TOKEN_KEY, token);
    localStorage.setItem(this.USER_KEY, JSON.stringify(user));
    this.currentUserSubject.next(user);
    this.isAuthenticatedSubject.next(true);
  }

  private getStoredUser(): User | null {
    const userStr = localStorage.getItem(this.USER_KEY);
    if (!userStr) {
      console.log('getStoredUser - No user in localStorage');
      return null;
    }
    try {
      const user = JSON.parse(userStr);
      console.log('getStoredUser - Parsed user:', user);
      return user;
    } catch (error) {
      console.error('getStoredUser - Error parsing user:', error);
      return null;
    }
  }

  private hasToken(): boolean {
    return !!localStorage.getItem(this.TOKEN_KEY);
  }
}

