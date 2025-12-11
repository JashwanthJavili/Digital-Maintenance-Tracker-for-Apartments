import { Injectable } from '@angular/core';
import {
  HttpRequest,
  HttpHandler,
  HttpEvent,
  HttpInterceptor
} from '@angular/common/http';
import { Observable, finalize } from 'rxjs';
import { LoadingService } from '../services/loading.service';

/**
 * HTTP Loading Interceptor
 * Shows/hides global loading spinner for all HTTP requests
 */
@Injectable()
export class LoadingInterceptor implements HttpInterceptor {
  constructor(private loadingService: LoadingService) {}

  intercept(request: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {
    // Skip loading indicator for certain requests if needed
    if (this.shouldSkipLoading(request.url)) {
      return next.handle(request);
    }

    // Show loading spinner
    this.loadingService.show();

    // Handle request and hide spinner when complete (success or error)
    return next.handle(request).pipe(
      finalize(() => {
        this.loadingService.hide();
      })
    );
  }

  /**
   * Determine if loading indicator should be skipped for this request
   * You can customize this based on your needs
   */
  private shouldSkipLoading(url: string): boolean {
    // Skip loading for health check endpoints
    if (url.includes('/health')) {
      return true;
    }

    // Add other conditions as needed
    // For example, skip for certain API endpoints that are very fast
    return false;
  }
}

