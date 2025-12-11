import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';
import { RequestService } from '../../../shared/services/request.service';
import { MaintenanceRequest } from '../../../shared/models/request.model';
import { ratingRangeValidator } from '../../../shared/validators/custom.validators';

@Component({
  selector: 'app-feedback-rating',
  templateUrl: './feedback-rating.component.html',
  styleUrls: ['./feedback-rating.component.scss']
})
export class FeedbackRatingComponent implements OnInit {
  @Input() request!: MaintenanceRequest;
  @Output() ratingSubmitted = new EventEmitter<number>();

  feedbackForm!: FormGroup;
  isLoading = false;
  isSubmitted = false;
  minRating = 1;
  maxRating = 5;

  get ratingControl() {
    return this.feedbackForm.get('rating');
  }

  get commentControl() {
    return this.feedbackForm.get('comment');
  }

  get commentLength(): number {
    return this.commentControl?.value?.length || 0;
  }

  maxCommentLength = 500;

  constructor(
    private fb: FormBuilder,
    private requestService: RequestService,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.initializeForm();
  }

  private initializeForm(): void {
    this.feedbackForm = this.fb.group({
      rating: [
        null,
        [
          Validators.required,
          ratingRangeValidator(this.minRating, this.maxRating)
        ]
      ],
      comment: ['', [Validators.maxLength(this.maxCommentLength)]]
    });
  }

  onSubmit(): void {
    this.isSubmitted = true;

    if (this.feedbackForm.invalid) {
      // Mark all fields as touched to show validation errors
      Object.keys(this.feedbackForm.controls).forEach(key => {
        this.feedbackForm.get(key)?.markAsTouched();
      });
      return;
    }

    this.isLoading = true;
    const rating = this.feedbackForm.value.rating;
    const comment = this.feedbackForm.value.comment?.trim() || null;

    // In a real app, you would call an API endpoint to update the feedback
    // For now, we'll emit the rating
    this.ratingSubmitted.emit(rating);

    this.snackBar.open(`Thank you! Your ${rating}-star rating has been submitted.`, 'Close', {
      duration: 5000,
      horizontalPosition: 'center',
      verticalPosition: 'top',
      panelClass: ['success-snackbar']
    });

    // Reset form after submission
    setTimeout(() => {
      this.feedbackForm.reset();
      this.isSubmitted = false;
      this.isLoading = false;
    }, 1000);
  }

  onCancel(): void {
    this.feedbackForm.reset();
    this.isSubmitted = false;
  }

  getRatingError(): string {
    const control = this.ratingControl;
    if (control && control.invalid && (control.touched || this.isSubmitted)) {
      if (control.hasError('required')) {
        return 'Rating is required';
      }
      if (control.hasError('ratingRange')) {
        const error = control.errors?.['ratingRange'];
        return error?.message || `Rating must be between ${this.minRating} and ${this.maxRating}`;
      }
    }
    return '';
  }

  getCommentError(): string {
    const control = this.commentControl;
    if (control && control.invalid && (control.touched || this.isSubmitted)) {
      if (control.hasError('maxlength')) {
        return `Comment must not exceed ${this.maxCommentLength} characters`;
      }
    }
    return '';
  }

  setRating(rating: number): void {
    this.ratingControl?.setValue(rating);
    this.ratingControl?.markAsTouched();
  }

  isRatingSelected(rating: number): boolean {
    return this.ratingControl?.value === rating;
  }
}

