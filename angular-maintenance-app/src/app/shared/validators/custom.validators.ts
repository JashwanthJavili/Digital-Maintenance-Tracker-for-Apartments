import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';
import { RequestStatus } from '../models/request.model';

/**
 * Validator to ensure status transitions follow the workflow order:
 * New → Assigned → In-Progress → Resolved
 */
export function statusWorkflowValidator(currentStatus: RequestStatus): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    if (!control.value) {
      return null; // Let required validator handle empty values
    }

    const newStatus = control.value as RequestStatus;
    
    // Define valid transitions
    const validTransitions: { [key in RequestStatus]: RequestStatus[] } = {
      [RequestStatus.NEW]: [RequestStatus.ASSIGNED],
      [RequestStatus.ASSIGNED]: [RequestStatus.IN_PROGRESS],
      [RequestStatus.IN_PROGRESS]: [RequestStatus.RESOLVED],
      [RequestStatus.RESOLVED]: [] // Resolved is final state
    };

    const allowedStatuses = validTransitions[currentStatus];
    
    if (!allowedStatuses || !allowedStatuses.includes(newStatus)) {
      return {
        invalidStatusTransition: {
          currentStatus,
          newStatus,
          allowedStatuses
        }
      };
    }

    return null;
  };
}

/**
 * Validator for feedback rating: must be between 1 and 5
 */
export function ratingRangeValidator(min: number = 1, max: number = 5): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    if (!control.value && control.value !== 0) {
      return null; // Let required validator handle empty values
    }

    const rating = Number(control.value);
    
    if (isNaN(rating)) {
      return { invalidRating: { value: control.value, message: 'Rating must be a number' } };
    }

    if (rating < min || rating > max) {
      return {
        ratingRange: {
          min,
          max,
          actual: rating,
          message: `Rating must be between ${min} and ${max}`
        }
      };
    }

    return null;
  };
}

/**
 * Validator for description minimum length
 */
export function minLengthValidator(minLength: number): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    if (!control.value) {
      return null; // Let required validator handle empty values
    }

    const value = control.value.trim();
    
    if (value.length < minLength) {
      return {
        minLength: {
          requiredLength: minLength,
          actualLength: value.length,
          message: `Description must be at least ${minLength} characters`
        }
      };
    }

    return null;
  };
}

/**
 * Validator to ensure category is selected
 */
export function categoryRequiredValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    if (!control.value || control.value === '') {
      return { categoryRequired: { message: 'Category is required' } };
    }
    return null;
  };
}

