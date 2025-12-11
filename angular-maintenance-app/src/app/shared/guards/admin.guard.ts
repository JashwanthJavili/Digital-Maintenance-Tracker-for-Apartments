import { Injectable } from '@angular/core';
import { Router, CanActivate, ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { UserRole } from '../models/user.model';

@Injectable({
  providedIn: 'root'
})
export class AdminGuard implements CanActivate {
  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  canActivate(
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot
  ): boolean {
    console.log('AdminGuard - Checking access to:', state.url);
    
    // Check if user is logged in
    if (!this.authService.isLoggedIn()) {
      console.log('AdminGuard - User not logged in, redirecting to login');
      this.router.navigate(['/auth/login'], { 
        queryParams: { returnUrl: state.url } 
      });
      return false;
    }

    // Get user role synchronously
    const role = this.authService.getRole();
    console.log('AdminGuard - Current role:', role);
    
    if (role !== UserRole.ADMIN) {
      console.log('AdminGuard - User is not an admin, redirecting');
      // Redirect based on actual role
      const user = this.authService.getCurrentUser();
      if (user) {
        switch (user.role) {
          case UserRole.RESIDENT:
            this.router.navigate(['/maintenance/new']);
            break;
          case UserRole.TECHNICIAN:
            this.router.navigate(['/technician/dashboard']);
            break;
          default:
            this.router.navigate(['/auth/login']);
        }
      } else {
        this.router.navigate(['/auth/login']);
      }
      return false;
    }

    console.log('AdminGuard - Access granted');
    return true;
  }
}

