import { Injectable } from '@angular/core';
import { Router, CanActivate, ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { UserRole } from '../models/user.model';

@Injectable({
  providedIn: 'root'
})
export class TechnicianGuard implements CanActivate {
  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  canActivate(
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot
  ): boolean {
    console.log('TechnicianGuard - Checking access to:', state.url);
    
    // Check if user is logged in
    if (!this.authService.isLoggedIn()) {
      console.log('TechnicianGuard - User not logged in, redirecting to login');
      this.router.navigate(['/auth/login'], { 
        queryParams: { returnUrl: state.url } 
      });
      return false;
    }

    // Get user role synchronously
    const role = this.authService.getRole();
    console.log('TechnicianGuard - Current role:', role);
    
    if (role !== UserRole.TECHNICIAN) {
      console.log('TechnicianGuard - User is not a technician, redirecting');
      // Redirect based on actual role
      const user = this.authService.getCurrentUser();
      if (user) {
        switch (user.role) {
          case UserRole.RESIDENT:
            this.router.navigate(['/maintenance/new']);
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

    console.log('TechnicianGuard - Access granted');
    return true;
  }
}

