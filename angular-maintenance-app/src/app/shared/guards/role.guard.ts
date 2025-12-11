import { Injectable } from '@angular/core';
import { CanActivate, ActivatedRouteSnapshot, Router } from '@angular/router';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { AuthService } from '../services/auth.service';
import { UserRole, User } from '../models/user.model';

@Injectable({
  providedIn: 'root'
})
export class RoleGuard implements CanActivate {
  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  canActivate(route: ActivatedRouteSnapshot): Observable<boolean> {
    const allowedRoles = route.data['roles'] as UserRole[];
    
    return this.authService.currentUser$.pipe(
      map((user: User | null) => {
        if (!user) {
          this.router.navigate(['/auth/login']);
          return false;
        }

        if (!allowedRoles || allowedRoles.length === 0) {
          return true;
        }

        if (!allowedRoles.includes(user.role)) {
          this.router.navigate(['/auth/login']);
          return false;
        }

        return true;
      })
    );
  }
}

