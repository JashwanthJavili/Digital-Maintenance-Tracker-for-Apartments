import { Component, Inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MaintenanceRequest, RequestStatus } from '../../../shared/models/request.model';
import { statusWorkflowValidator } from '../../../shared/validators/custom.validators';

export interface StatusUpdateDialogData {
  request: MaintenanceRequest;
  newStatus: RequestStatus;
  currentStatus: RequestStatus;
}

@Component({
  selector: 'app-status-update-dialog',
  templateUrl: './status-update-dialog.component.html',
  styleUrls: ['./status-update-dialog.component.scss']
})
export class StatusUpdateDialogComponent implements OnInit {
  statusForm!: FormGroup;
  notesForm!: FormGroup;
  request: MaintenanceRequest;
  newStatus: RequestStatus;
  currentStatus: RequestStatus;
  maxNotesLength = 500;
  workflowError = '';
  RequestStatus = RequestStatus; // Expose enum to template

  get statusControl() {
    return this.statusForm.get('status');
  }

  get notesControl() {
    return this.notesForm.get('notes');
  }

  get notesLength(): number {
    return this.notesControl?.value?.length || 0;
  }

  constructor(
    private fb: FormBuilder,
    private dialogRef: MatDialogRef<StatusUpdateDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: StatusUpdateDialogData
  ) {
    this.request = data.request;
    this.newStatus = data.newStatus;
    this.currentStatus = data.currentStatus;
  }

  ngOnInit(): void {
    // Status form with workflow validation
    this.statusForm = this.fb.group({
      status: [this.newStatus, [Validators.required, statusWorkflowValidator(this.currentStatus)]]
    });

    // Notes form
    this.notesForm = this.fb.group({
      notes: ['', [Validators.maxLength(this.maxNotesLength)]]
    });

    // Watch for status changes to validate workflow
    this.statusControl?.valueChanges.subscribe(() => {
      this.validateWorkflow();
    });

    // Initial validation
    this.validateWorkflow();
  }

  validateWorkflow(): void {
    const statusErrors = this.statusControl?.errors;
    if (statusErrors?.['invalidStatusTransition']) {
      const error = statusErrors['invalidStatusTransition'];
      const allowedStatuses = error.allowedStatuses;
      if (allowedStatuses.length === 0) {
        this.workflowError = `Cannot change status. Request is already ${this.currentStatus} and cannot be modified.`;
      } else {
        this.workflowError = `Invalid status transition. From "${this.currentStatus}", you can only change to: ${allowedStatuses.join(', ')}`;
      }
    } else {
      this.workflowError = '';
    }
  }

  getStatusLabel(status: RequestStatus): string {
    switch (status) {
      case RequestStatus.ASSIGNED:
        return 'Start Work';
      case RequestStatus.IN_PROGRESS:
        return 'Mark as Resolved';
      case RequestStatus.RESOLVED:
        return 'Resolved';
      default:
        return status;
    }
  }

  getStatusMessage(status: RequestStatus): string {
    switch (status) {
      case RequestStatus.IN_PROGRESS:
        return 'You are about to start working on this request. Add any notes about the work you plan to do.';
      case RequestStatus.RESOLVED:
        return 'You are about to mark this request as resolved. Add any notes about the work completed.';
      default:
        return 'Update the status of this request.';
    }
  }

  getCurrentStatusColor(): string {
    switch (this.currentStatus) {
      case RequestStatus.NEW:
        return 'primary';
      case RequestStatus.ASSIGNED:
        return 'accent';
      case RequestStatus.IN_PROGRESS:
        return 'warn';
      case RequestStatus.RESOLVED:
        return '';
      default:
        return '';
    }
  }

  getNewStatusColor(): string {
    switch (this.newStatus) {
      case RequestStatus.NEW:
        return 'primary';
      case RequestStatus.ASSIGNED:
        return 'accent';
      case RequestStatus.IN_PROGRESS:
        return 'warn';
      case RequestStatus.RESOLVED:
        return '';
      default:
        return '';
    }
  }

  onCancel(): void {
    this.dialogRef.close();
  }

  onSubmit(): void {
    // Validate both forms
    if (this.statusForm.invalid) {
      this.statusControl?.markAsTouched();
      return;
    }

    if (this.notesForm.invalid) {
      this.notesControl?.markAsTouched();
      return;
    }

    // Check workflow validation
    if (this.workflowError) {
      return;
    }

    const newStatus = this.statusForm.value.status;
    
    // Ensure status transition is valid
    if (!this.isValidStatusTransition(this.currentStatus, newStatus)) {
      this.workflowError = `Invalid status transition from "${this.currentStatus}" to "${newStatus}"`;
      return;
    }

    this.dialogRef.close({
      status: newStatus,
      notes: this.notesForm.value.notes || undefined
    });
  }

  private isValidStatusTransition(current: RequestStatus, newStatus: RequestStatus): boolean {
    const validTransitions: { [key in RequestStatus]: RequestStatus[] } = {
      [RequestStatus.NEW]: [RequestStatus.ASSIGNED],
      [RequestStatus.ASSIGNED]: [RequestStatus.IN_PROGRESS],
      [RequestStatus.IN_PROGRESS]: [RequestStatus.RESOLVED],
      [RequestStatus.RESOLVED]: [] // Resolved is final state
    };

    const allowedStatuses = validTransitions[current];
    return allowedStatuses ? allowedStatuses.includes(newStatus) : false;
  }
}

