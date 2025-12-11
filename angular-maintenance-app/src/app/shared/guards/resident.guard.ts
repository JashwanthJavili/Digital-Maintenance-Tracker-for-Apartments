import { Injectable } from '@angular/core';
import { Router, CanActivate, ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { UserRole } from '../models/user.model';

@Injectable({
  providedIn: 'root'
})
export class ResidentGuard implements CanActivate {
  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  canActivate(
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot
  ): boolean {
    console.log('ResidentGuard - Checking access to:', state.url);
    
    // Check if user is logged in
    if (!this.authService.isLoggedIn()) {
      console.log('ResidentGuard - User not logged in, redirecting to login');
      this.router.navigate(['/auth/login'], { 
        queryParams: { returnUrl: state.url } 
      });
      return false;
    }

    // Get user role synchronously
    const role = this.authService.getRole();
    console.log('ResidentGuard - Current role:', role);
    
    if (role !== UserRole.RESIDENT) {
      console.log('ResidentGuard - User is not a resident, redirecting');
      // Redirect based on actual role
      const user = this.authService.getCurrentUser();
      if (user) {
        switch (user.role) {
          case UserRole.TECHNICIAN:
            this.router.navigate(['/technician/dashboard']);
            break;
          case UserRole.ADMIN:
            this.router.navigate(['/admin/dashboard']);
            break;
          default:
            this.router.navigate(['/auth/login']);
        }
      } else {
        this.router.navigate(['/auth/login']);
      }
      return false;
    }

    console.log('ResidentGuard - Access granted');
    return true;
  }
}

