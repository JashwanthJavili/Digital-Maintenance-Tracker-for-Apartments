import { Component, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatTableDataSource } from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { RequestService } from '../../../shared/services/request.service';
import { AuthService } from '../../../shared/services/auth.service';
import { MaintenanceRequest, RequestStatus, UpdateStatusDto } from '../../../shared/models/request.model';
import { StatusUpdateDialogComponent } from '../status-update-dialog/status-update-dialog.component';
import { MediaPreviewDialogComponent } from '../../../shared/components/media-preview-dialog/media-preview-dialog.component';

@Component({
  selector: 'app-technician-dashboard',
  templateUrl: './technician-dashboard.component.html',
  styleUrls: ['./technician-dashboard.component.scss']
})
export class TechnicianDashboardComponent implements OnInit {
  displayedColumns: string[] = ['id', 'category', 'description', 'media', 'status', 'created_at', 'actions'];
  dataSource = new MatTableDataSource<MaintenanceRequest>([]);
  requests: MaintenanceRequest[] = [];
  isLoading = false;
  errorMessage = '';
  RequestStatus = RequestStatus;

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  constructor(
    private requestService: RequestService,
    private authService: AuthService,
    private snackBar: MatSnackBar,
    private dialog: MatDialog
  ) {}

  ngOnInit(): void {
    // Load requests immediately - user is guaranteed by guard
    this.loadRequests();
  }

  ngAfterViewInit(): void {
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
    
    this.dataSource.sortingDataAccessor = (item, property) => {
      switch (property) {
        case 'created_at':
          return new Date(item.created_at).getTime();
        default:
          return (item as any)[property];
      }
    };
  }

  loadRequests(): void {
    this.isLoading = true;
    this.errorMessage = '';
    const user = this.authService.getCurrentUser();
    
    if (!user || !user.id) {
      this.errorMessage = 'User information not found. Please login again.';
      this.isLoading = false;
      return;
    }

    this.requestService.getRequestsByTechnician(user.id).subscribe({
      next: (response: any) => {
        if (response.success && response.data) {
          this.requests = response.data.map((req: any) => ({
            ...req,
            created_at: new Date(req.created_at)
          }));
          this.dataSource.data = this.requests;
        } else {
          this.errorMessage = response.message || 'No assigned requests found';
        }
      },
      error: (error: any) => {
        console.error('Error loading requests:', error);
        this.errorMessage = error.error?.message || 'Failed to load requests. Please try again.';
        this.snackBar.open(this.errorMessage, 'Close', {
          duration: 5000,
          panelClass: ['error-snackbar']
        });
      },
      complete: () => {
        this.isLoading = false;
      }
    });
  }

  openStatusUpdateDialog(request: MaintenanceRequest, newStatus: RequestStatus): void {
    const dialogRef = this.dialog.open(StatusUpdateDialogComponent, {
      width: '500px',
      data: {
        request: request,
        newStatus: newStatus,
        currentStatus: request.status
      }
    });

    dialogRef.afterClosed().subscribe((result: { status?: RequestStatus; notes?: string } | undefined) => {
      if (result !== undefined && result.status) {
        this.updateStatus(request.id, result.status, result?.notes);
      }
    });
  }

  updateStatus(requestId: number, newStatus: RequestStatus, notes?: string): void {
    const updateData: UpdateStatusDto = {
      request_id: requestId,
      status: newStatus
    };

    if (notes && notes.trim()) {
      updateData.notes = notes.trim();
    }

    this.requestService.updateStatus(updateData).subscribe({
      next: (response: any) => {
        if (response.success) {
          this.snackBar.open('Status updated successfully', 'Close', {
            duration: 5000,
            horizontalPosition: 'center',
            verticalPosition: 'top',
            panelClass: ['success-snackbar']
          });
          this.loadRequests();
        } else {
          this.snackBar.open(response.message || 'Failed to update status', 'Close', {
            duration: 3000,
            panelClass: ['error-snackbar']
          });
        }
      },
      error: (error: any) => {
        const errorMsg = error.error?.message || error.error?.error || 'Failed to update status. Please try again.';
        this.snackBar.open(errorMsg, 'Close', {
          duration: 5000,
          horizontalPosition: 'center',
          verticalPosition: 'top',
          panelClass: ['error-snackbar']
        });
      }
    });
  }

  canUpdateToInProgress(status: RequestStatus): boolean {
    return status === RequestStatus.ASSIGNED;
  }

  canUpdateToResolved(status: RequestStatus): boolean {
    return status === RequestStatus.IN_PROGRESS;
  }

  getStatusColor(status: RequestStatus): string {
    switch (status) {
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

  getStatusIcon(status: RequestStatus): string {
    switch (status) {
      case RequestStatus.NEW:
        return 'new_releases';
      case RequestStatus.ASSIGNED:
        return 'assignment';
      case RequestStatus.IN_PROGRESS:
        return 'build';
      case RequestStatus.RESOLVED:
        return 'check_circle';
      default:
        return 'help';
    }
  }

  getCategoryIcon(category: string): string {
    const iconMap: { [key: string]: string } = {
      'Plumbing': 'plumbing',
      'Electrical': 'electrical_services',
      'HVAC': 'ac_unit',
      'Carpentry': 'carpenter',
      'Painting': 'format_paint',
      'Appliances': 'kitchen',
      'Flooring': 'layers',
      'Roofing': 'roofing',
      'Landscaping': 'yard',
      'Other': 'more_horiz'
    };
    return iconMap[category] || 'build';
  }

  refreshRequests(): void {
    this.loadRequests();
  }

  truncateDescription(description: string, maxLength: number = 80): string {
    if (description.length <= maxLength) {
      return description;
    }
    return description.substring(0, maxLength) + '...';
  }

  openMediaPreview(mediaUrl: string): void {
    this.dialog.open(MediaPreviewDialogComponent, {
      width: '800px',
      maxWidth: '90vw',
      maxHeight: '90vh',
      data: { mediaUrl }
    });
  }
}

