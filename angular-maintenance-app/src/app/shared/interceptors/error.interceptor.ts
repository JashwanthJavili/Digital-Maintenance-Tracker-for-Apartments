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
import { HttpErrorService } from '../services/http-error.service';

/**
 * HTTP Error Interceptor
 * Intercepts HTTP errors and displays user-friendly messages via Material Snackbar
 */
@Injectable()
export class ErrorInterceptor implements HttpInterceptor {
  constructor(private errorService: HttpErrorService) {}

  intercept(request: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {
    return next.handle(request).pipe(
      catchError((error: HttpErrorResponse) => {
        // Skip error handling for certain endpoints if needed
        // For example, you might want to skip error handling for login attempts
        const skipErrorHandling = this.shouldSkipErrorHandling(request.url, error.status);

        if (!skipErrorHandling) {
          // Handle different error status codes
          this.handleHttpError(error);
        }

        // Re-throw error so components can still handle it if needed
        return throwError(() => error);
      })
    );
  }

  /**
   * Determine if error handling should be skipped for this request
   */
  private shouldSkipErrorHandling(url: string, status: number): boolean {
    // Skip error handling for 401 errors on login/register endpoints
    // These are handled by the AuthInterceptor
    if (status === 401 && (url.includes('/auth/login') || url.includes('/auth/register'))) {
      return true;
    }

    // Add other conditions as needed
    return false;
  }

  /**
   * Handle HTTP error based on status code
   */
  private handleHttpError(error: HttpErrorResponse): void {
    switch (error.status) {
      case 400:
        // Bad Request - Show validation/input errors
        this.errorService.handleError(error);
        break;

      case 401:
        // Unauthorized - AuthInterceptor handles logout, but we can show a message
        // Note: AuthInterceptor already handles navigation, so we just show message
        this.errorService.handleError(error);
        break;

      case 403:
        // Forbidden - Show permission error
        // Note: AuthInterceptor handles navigation, but we show message here
        this.errorService.handleError(error);
        break;

      case 404:
        // Not Found - Show not found message
        this.errorService.handleError(error);
        break;

      case 409:
        // Conflict - Show conflict message
        this.errorService.handleError(error);
        break;

      case 422:
        // Unprocessable Entity - Show validation errors
        this.errorService.handleError(error);
        break;

      case 500:
        // Internal Server Error - Show server error message
        this.errorService.handleError(error);
        break;

      case 503:
        // Service Unavailable - Show service unavailable message
        this.errorService.handleError(error);
        break;

      default:
        // Handle other errors
        if (error.status >= 400) {
          this.errorService.handleError(error);
        }
        break;
    }
  }
}

