import { Injectable } from '@angular/core';
import { Router, CanActivate, ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate {
  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  canActivate(
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot
  ): boolean {
    const isAuthenticated = this.authService.isLoggedIn();
    const user = this.authService.getCurrentUser();
    
    console.log('AuthGuard - isAuthenticated:', isAuthenticated, 'user:', user?.email, 'for route:', state.url);
    
    if (!isAuthenticated || !user) {
      console.log('AuthGuard - Redirecting to login');
      this.router.navigate(['/auth/login'], { queryParams: { returnUrl: state.url } });
      return false;
    }
    
    return true;
  }
}

