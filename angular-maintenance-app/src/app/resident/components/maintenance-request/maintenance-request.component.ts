import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, AbstractControl, ValidationErrors } from '@angular/forms';
import { RequestService } from '../../../shared/services/request.service';
import { AuthService } from '../../../shared/services/auth.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';
import { CreateRequestDto } from '../../../shared/models/request.model';
import { categoryRequiredValidator, minLengthValidator } from '../../../shared/validators/custom.validators';

// Custom URL validator
function urlValidator(control: AbstractControl): ValidationErrors | null {
  if (!control.value || control.value === '') {
    return null; // Optional field, no error if empty
  }
  const urlPattern = /^(https?:\/\/)?([\da-z\.-]+)\.([a-z\.]{2,6})([\/\w \.-]*)*\/?$/;
  return urlPattern.test(control.value) ? null : { invalidUrl: true };
}

@Component({
  selector: 'app-maintenance-request',
  templateUrl: './maintenance-request.component.html',
  styleUrls: ['./maintenance-request.component.scss']
})
export class MaintenanceRequestComponent implements OnInit {
  requestForm!: FormGroup;
  isLoading = false;
  isSubmitted = false;
  errorMessage = '';
  
  categories = [
    'Plumbing',
    'Electrical',
    'HVAC',
    'Carpentry',
    'Painting',
    'Appliances',
    'Flooring',
    'Roofing',
    'Landscaping',
    'Other'
  ];

  get categoryControl() {
    return this.requestForm.get('category');
  }

  get descriptionControl() {
    return this.requestForm.get('description');
  }

  get mediaControl() {
    return this.requestForm.get('media');
  }

  get descriptionLength(): number {
    return this.descriptionControl?.value?.length || 0;
  }

  get maxDescriptionLength(): number {
    return 1000;
  }

  constructor(
    private fb: FormBuilder,
    private requestService: RequestService,
    private authService: AuthService,
    private snackBar: MatSnackBar,
    private router: Router
  ) {}

  ngOnInit(): void {
    // Check if user is logged in
    if (!this.authService.isLoggedIn()) {
      this.router.navigate(['/auth/login']);
      return;
    }

    this.initializeForm();
  }

  private initializeForm(): void {
    this.requestForm = this.fb.group({
      category: ['', [categoryRequiredValidator()]],
      description: [
        '',
        [
          Validators.required,
          minLengthValidator(10),
          Validators.maxLength(this.maxDescriptionLength)
        ]
      ],
      media: ['', [urlValidator]]
    });
  }

  onSubmit(): void {
    this.isSubmitted = true;
    this.errorMessage = '';

    if (this.requestForm.invalid) {
      // Mark all fields as touched to show validation errors
      Object.keys(this.requestForm.controls).forEach(key => {
        this.requestForm.get(key)?.markAsTouched();
      });
      return;
    }

    if (!this.authService.isLoggedIn()) {
      this.errorMessage = 'You must be logged in to submit a request';
      this.router.navigate(['/auth/login']);
      return;
    }

    this.isLoading = true;
    const user = this.authService.getCurrentUser();

    if (!user || !user.id) {
      this.errorMessage = 'User information not found. Please login again.';
      this.isLoading = false;
      this.authService.logout();
      return;
    }

    const requestData: CreateRequestDto = {
      resident_id: user.id,
      category: this.requestForm.value.category.trim(),
      description: this.requestForm.value.description.trim(),
      media: this.requestForm.value.media?.trim() || null
    };

    this.requestService.createRequest(requestData).subscribe({
      next: (response: any) => {
        if (response.success) {
          this.snackBar.open('Request created successfully!', 'Close', {
            duration: 5000,
            horizontalPosition: 'center',
            verticalPosition: 'top',
            panelClass: ['success-snackbar']
          });
          
          // Reset form
          this.requestForm.reset();
          this.isSubmitted = false;
          
          // Optionally navigate to history
          setTimeout(() => {
            this.router.navigate(['/resident/history']);
          }, 1500);
        } else {
          this.errorMessage = response.message || 'Failed to create request';
        }
      },
      error: (error: any) => {
        console.error('Error creating request:', error);
        this.errorMessage = error.error?.message || error.error?.error || 'Failed to create request. Please try again.';
        this.snackBar.open(this.errorMessage, 'Close', {
          duration: 5000,
          horizontalPosition: 'center',
          verticalPosition: 'top',
          panelClass: ['error-snackbar']
        });
      },
      complete: () => {
        this.isLoading = false;
      }
    });
  }

  onReset(): void {
    this.requestForm.reset();
    this.isSubmitted = false;
    this.errorMessage = '';
  }

  getFieldError(fieldName: string): string {
    const control = this.requestForm.get(fieldName);
    if (control && control.invalid && (control.touched || this.isSubmitted)) {
      if (control.hasError('required')) {
        return `${this.getFieldLabel(fieldName)} is required`;
      }
      if (control.hasError('minlength')) {
        const minLength = control.errors?.['minlength'].requiredLength;
        return `${this.getFieldLabel(fieldName)} must be at least ${minLength} characters`;
      }
      if (control.hasError('maxlength')) {
        const maxLength = control.errors?.['maxlength'].requiredLength;
        return `${this.getFieldLabel(fieldName)} must not exceed ${maxLength} characters`;
      }
      if (control.hasError('invalidUrl')) {
        return 'Please enter a valid URL';
      }
    }
    return '';
  }

  private getFieldLabel(fieldName: string): string {
    const labels: { [key: string]: string } = {
      category: 'Category',
      description: 'Description',
      media: 'Media URL'
    };
    return labels[fieldName] || fieldName;
  }
}

