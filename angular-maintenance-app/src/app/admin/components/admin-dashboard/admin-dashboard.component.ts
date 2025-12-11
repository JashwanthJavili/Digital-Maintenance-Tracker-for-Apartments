import { Component, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { MatTableDataSource } from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatDialog } from '@angular/material/dialog';
import { RequestService } from '../../../shared/services/request.service';
import { UserService } from '../../../shared/services/user.service';
import { AuthService } from '../../../shared/services/auth.service';
import { MaintenanceRequest, RequestStatus } from '../../../shared/models/request.model';
import { User, UserRole } from '../../../shared/models/user.model';
import { MediaPreviewDialogComponent } from '../../../shared/components/media-preview-dialog/media-preview-dialog.component';

@Component({
  selector: 'app-admin-dashboard',
  templateUrl: './admin-dashboard.component.html',
  styleUrls: ['./admin-dashboard.component.scss']
})
export class AdminDashboardComponent implements OnInit {
  // New Requests Table
  newRequestsColumns: string[] = ['id', 'category', 'description', 'media', 'resident_id', 'created_at', 'assign'];
  newRequestsDataSource = new MatTableDataSource<MaintenanceRequest>([]);
  newRequests: MaintenanceRequest[] = [];

  // All Requests Table
  allRequestsColumns: string[] = ['id', 'category', 'description', 'media', 'status', 'technician_id', 'resident_id', 'created_at'];
  allRequestsDataSource = new MatTableDataSource<MaintenanceRequest>([]);
  allRequests: MaintenanceRequest[] = [];

  technicians: User[] = [];
  isLoading = false;
  isLoadingTechnicians = false;
  errorMessage = '';
  RequestStatus = RequestStatus;
  
  // Filters
  statusFilterForm!: FormGroup;
  statusFilter: RequestStatus | 'All' = 'All';
  categoryFilter = '';
  searchFilter = '';

  @ViewChild('newRequestsPaginator') newRequestsPaginator!: MatPaginator;
  @ViewChild('newRequestsSort') newRequestsSort!: MatSort;
  @ViewChild('allRequestsPaginator') allRequestsPaginator!: MatPaginator;
  @ViewChild('allRequestsSort') allRequestsSort!: MatSort;

  constructor(
    private requestService: RequestService,
    private userService: UserService,
    private authService: AuthService,
    private snackBar: MatSnackBar,
    private fb: FormBuilder,
    private dialog: MatDialog
  ) {}

  ngOnInit(): void {
    this.statusFilterForm = this.fb.group({
      status: ['All']
    });

    // Load data immediately - user is guaranteed by guard
    this.loadTechnicians();
    this.loadNewRequests();
    this.loadAllRequests();
  }

  ngAfterViewInit(): void {
    this.newRequestsDataSource.paginator = this.newRequestsPaginator;
    this.newRequestsDataSource.sort = this.newRequestsSort;
    this.allRequestsDataSource.paginator = this.allRequestsPaginator;
    this.allRequestsDataSource.sort = this.allRequestsSort;

    // Custom sorting
    this.newRequestsDataSource.sortingDataAccessor = (item, property) => {
      switch (property) {
        case 'created_at':
          return new Date(item.created_at).getTime();
        default:
          return (item as any)[property];
      }
    };

    this.allRequestsDataSource.sortingDataAccessor = (item, property) => {
      switch (property) {
        case 'created_at':
          return new Date(item.created_at).getTime();
        default:
          return (item as any)[property];
      }
    };
  }

  loadTechnicians(): void {
    this.isLoadingTechnicians = true;
    this.userService.getTechnicians().subscribe({
      next: (response: any) => {
        if (response.success && response.data) {
          this.technicians = response.data;
        }
      },
      error: (error: any) => {
        console.error('Error loading technicians:', error);
        this.snackBar.open('Failed to load technicians', 'Close', { duration: 3000 });
      },
      complete: () => {
        this.isLoadingTechnicians = false;
      }
    });
  }

  loadNewRequests(): void {
    this.isLoading = true;
    this.errorMessage = '';

    this.requestService.getRequestsByStatus(RequestStatus.NEW).subscribe({
      next: (response: any) => {
        if (response.success && response.data) {
          this.newRequests = response.data.map((req: any) => ({
            ...req,
            created_at: new Date(req.created_at)
          }));
          this.newRequestsDataSource.data = this.newRequests;
        } else {
          this.errorMessage = response.message || 'No new requests found';
        }
      },
      error: (error: any) => {
        console.error('Error loading new requests:', error);
        this.errorMessage = error.error?.message || 'Failed to load new requests';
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

  loadAllRequests(): void {
    this.requestService.getAllRequests().subscribe({
      next: (response: any) => {
        if (response.success && response.data) {
          this.allRequests = response.data.map((req: any) => ({
            ...req,
            created_at: new Date(req.created_at)
          }));
          this.applyFilters();
        }
      },
      error: (error: any) => {
        console.error('Error loading all requests:', error);
        this.snackBar.open('Failed to load requests', 'Close', { duration: 3000 });
      }
    });
  }

  assignTechnician(requestId: number, technicianId: number): void {
    if (!technicianId) {
      this.snackBar.open('Please select a technician', 'Close', { duration: 3000 });
      return;
    }

    this.requestService.assignTechnician({ request_id: requestId, technician_id: technicianId }).subscribe({
      next: (response: any) => {
        if (response.success) {
          this.snackBar.open('Technician assigned successfully', 'Close', {
            duration: 5000,
            horizontalPosition: 'center',
            verticalPosition: 'top',
            panelClass: ['success-snackbar']
          });
          this.loadNewRequests();
          this.loadAllRequests();
        }
      },
      error: (error: any) => {
        const errorMsg = error.error?.message || error.error?.error || 'Failed to assign technician';
        this.snackBar.open(errorMsg, 'Close', {
          duration: 5000,
          horizontalPosition: 'center',
          verticalPosition: 'top',
          panelClass: ['error-snackbar']
        });
      }
    });
  }

  applyFilters(): void {
    let filteredData = [...this.allRequests];

    // Status filter
    if (this.statusFilter !== 'All') {
      filteredData = filteredData.filter(req => req.status === this.statusFilter);
    }

    // Category filter
    if (this.categoryFilter) {
      filteredData = filteredData.filter(req =>
        req.category.toLowerCase().includes(this.categoryFilter.toLowerCase())
      );
    }

    // Search filter
    if (this.searchFilter) {
      const searchLower = this.searchFilter.toLowerCase();
      filteredData = filteredData.filter(req =>
        req.description.toLowerCase().includes(searchLower) ||
        req.category.toLowerCase().includes(searchLower) ||
        req.id.toString().includes(searchLower)
      );
    }

    this.allRequestsDataSource.data = filteredData;

    if (this.allRequestsPaginator) {
      this.allRequestsPaginator.firstPage();
    }
  }

  onStatusFilterChange(): void {
    this.statusFilter = this.statusFilterForm.value.status;
    this.applyFilters();
  }

  onCategoryFilterChange(category: string): void {
    this.categoryFilter = category;
    this.applyFilters();
  }

  onSearchChange(searchValue: string): void {
    this.searchFilter = searchValue;
    this.applyFilters();
  }

  clearFilters(): void {
    this.statusFilter = 'All';
    this.categoryFilter = '';
    this.searchFilter = '';
    this.statusFilterForm.patchValue({ status: 'All' });
    this.applyFilters();
  }

  refreshData(): void {
    this.loadNewRequests();
    this.loadAllRequests();
    this.loadTechnicians();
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

  getTechnicianName(technicianId: number | null): string {
    if (!technicianId) return 'Not assigned';
    const technician = this.technicians.find(t => t.id === technicianId);
    return technician ? technician.name : `Technician #${technicianId}`;
  }

  truncateDescription(description: string, maxLength: number = 80): string {
    if (description.length <= maxLength) {
      return description;
    }
    return description.substring(0, maxLength) + '...';
  }

  getOngoingRequests(): MaintenanceRequest[] {
    return this.allRequests.filter(req =>
      req.status === RequestStatus.ASSIGNED || req.status === RequestStatus.IN_PROGRESS
    );
  }

  get ongoingRequestsDataSource(): MatTableDataSource<MaintenanceRequest> {
    const ongoing = this.getOngoingRequests();
    const dataSource = new MatTableDataSource<MaintenanceRequest>(ongoing);
    if (this.allRequestsSort) {
      dataSource.sort = this.allRequestsSort;
      dataSource.sortingDataAccessor = (item, property) => {
        switch (property) {
          case 'created_at':
            return new Date(item.created_at).getTime();
          default:
            return (item as any)[property];
        }
      };
    }
    return dataSource;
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

