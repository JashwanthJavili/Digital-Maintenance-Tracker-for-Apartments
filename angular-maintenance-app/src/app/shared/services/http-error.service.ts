import { Injectable } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { MatSnackBar, MatSnackBarConfig } from '@angular/material/snack-bar';

export interface ErrorMessage {
  message: string;
  action?: string;
  duration?: number;
  panelClass?: string[];
}

@Injectable({
  providedIn: 'root'
})
export class HttpErrorService {
  private readonly DEFAULT_DURATION = 5000;
  private readonly DEFAULT_ACTION = 'Close';

  constructor(private snackBar: MatSnackBar) {}

  /**
   * Handle HTTP error and show appropriate snackbar message
   */
  handleError(error: HttpErrorResponse, customMessage?: string): void {
    const errorMessage = this.getErrorMessage(error, customMessage);
    const config = this.getSnackbarConfig(error.status);

    this.snackBar.open(
      errorMessage.message,
      errorMessage.action || this.DEFAULT_ACTION,
      {
        duration: errorMessage.duration || config.duration,
        horizontalPosition: 'center',
        verticalPosition: 'top',
        panelClass: errorMessage.panelClass || config.panelClass,
      }
    );
  }

  /**
   * Show success message
   */
  showSuccess(message: string, duration?: number): void {
    this.snackBar.open(message, this.DEFAULT_ACTION, {
      duration: duration || this.DEFAULT_DURATION,
      horizontalPosition: 'center',
      verticalPosition: 'top',
      panelClass: ['success-snackbar'],
    });
  }

  /**
   * Show info message
   */
  showInfo(message: string, duration?: number): void {
    this.snackBar.open(message, this.DEFAULT_ACTION, {
      duration: duration || this.DEFAULT_DURATION,
      horizontalPosition: 'center',
      verticalPosition: 'top',
      panelClass: ['info-snackbar'],
    });
  }

  /**
   * Show warning message
   */
  showWarning(message: string, duration?: number): void {
    this.snackBar.open(message, this.DEFAULT_ACTION, {
      duration: duration || this.DEFAULT_DURATION,
      horizontalPosition: 'center',
      verticalPosition: 'top',
      panelClass: ['warning-snackbar'],
    });
  }

  /**
   * Get user-friendly error message based on HTTP status code
   */
  private getErrorMessage(error: HttpErrorResponse, customMessage?: string): ErrorMessage {
    // Use custom message if provided
    if (customMessage) {
      return { message: customMessage };
    }

    // Extract message from error response
    const serverMessage = this.extractServerMessage(error);

    switch (error.status) {
      case 400:
        return {
          message: serverMessage || 'Invalid request. Please check your input and try again.',
          duration: 6000,
        };

      case 401:
        return {
          message: serverMessage || 'Your session has expired. Please log in again.',
          duration: 5000,
        };

      case 403:
        return {
          message: serverMessage || 'You do not have permission to perform this action.',
          duration: 5000,
        };

      case 404:
        return {
          message: serverMessage || 'The requested resource was not found.',
          duration: 5000,
        };

      case 409:
        return {
          message: serverMessage || 'A conflict occurred. Please try again.',
          duration: 6000,
        };

      case 422:
        return {
          message: serverMessage || 'Validation failed. Please check your input.',
          duration: 6000,
        };

      case 500:
        return {
          message: serverMessage || 'An internal server error occurred. Please try again later.',
          duration: 7000,
        };

      case 503:
        return {
          message: serverMessage || 'Service is temporarily unavailable. Please try again later.',
          duration: 7000,
        };

      default:
        return {
          message: serverMessage || 'An unexpected error occurred. Please try again.',
          duration: 5000,
        };
    }
  }

  /**
   * Extract error message from HTTP error response
   */
  private extractServerMessage(error: HttpErrorResponse): string | null {
    if (error.error) {
      // Try to get message from error.error.message
      if (error.error.message) {
        return error.error.message;
      }
      // Try error.error.error (some APIs use this format)
      if (error.error.error) {
        return error.error.error;
      }
      // Try error.error (if it's a string)
      if (typeof error.error === 'string') {
        return error.error;
      }
      // Try to get validation errors
      if (error.error.errors && Array.isArray(error.error.errors)) {
        return error.error.errors.join(', ');
      }
    }
    return error.message || null;
  }

  /**
   * Get snackbar configuration based on error status
   */
  private getSnackbarConfig(status: number): MatSnackBarConfig {
    switch (status) {
      case 400:
        return {
          duration: 6000,
          panelClass: ['error-snackbar'],
        };

      case 401:
        return {
          duration: 5000,
          panelClass: ['warning-snackbar'],
        };

      case 403:
        return {
          duration: 5000,
          panelClass: ['warning-snackbar'],
        };

      case 500:
      case 503:
        return {
          duration: 7000,
          panelClass: ['error-snackbar'],
        };

      default:
        return {
          duration: 5000,
          panelClass: ['error-snackbar'],
        };
    }
  }
}

