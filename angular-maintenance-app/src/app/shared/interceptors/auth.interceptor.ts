import { Injectable } from '@angular/core';
import {
  HttpRequest,
  HttpHandler,
  HttpEvent,
  HttpInterceptor,
  HttpErrorResponse
} from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { UserRole } from '../models/user.model';

@Injectable()
export class AuthInterceptor implements HttpInterceptor {
  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  intercept(request: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {
    // Get token from AuthService
    const token = this.authService.getToken();

    // Clone the request and add Authorization header if token exists
    if (token) {
      request = request.clone({
        setHeaders: {
          Authorization: `Bearer ${token}`
        }
      });
    }

    // Handle the request and catch errors
    return next.handle(request).pipe(
      catchError((error: HttpErrorResponse) => {
        console.log('HTTP Error:', error.status, error.url);
        // Handle 401 Unauthorized errors
        if (error.status === 401) {
          console.log('401 Unauthorized - logging out user');
          // Token expired or invalid - logout user
          this.authService.logout();
          this.router.navigate(['/auth/login']);
        }

        // Handle 403 Forbidden errors
        if (error.status === 403) {
          // User doesn't have permission - redirect to appropriate page
          const role = this.authService.getRole();
          if (role) {
            switch (role) {
              case 'Resident':
                this.router.navigate(['/resident']);
                break;
              case 'Technician':
                this.router.navigate(['/technician']);
                break;
              case 'Admin':
                this.router.navigate(['/admin']);
                break;
            }
          }
        }

        // Return error to be handled by component
        return throwError(() => error);
      })
    );
  }
}

