import { Component, OnInit, ViewChild } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { RequestService } from '../../../shared/services/request.service';
import { AuthService } from '../../../shared/services/auth.service';
import { MaintenanceRequest, RequestStatus } from '../../../shared/models/request.model';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-request-history',
  templateUrl: './request-history.component.html',
  styleUrls: ['./request-history.component.scss']
})
export class RequestHistoryComponent implements OnInit {
  displayedColumns: string[] = ['id', 'category', 'description', 'status', 'created_at', 'actions'];
  dataSource = new MatTableDataSource<MaintenanceRequest>([]);
  requests: MaintenanceRequest[] = [];
  isLoading = false;
  errorMessage = '';
  viewMode: 'table' | 'cards' = 'table';
  RequestStatus = RequestStatus;

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  constructor(
    private requestService: RequestService,
    private authService: AuthService,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.loadRequests();
  }

  ngAfterViewInit(): void {
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
    
    // Custom sorting for description column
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

    this.requestService.getRequestsByResident(user.id).subscribe({
      next: (response: any) => {
        if (response.success && response.data) {
          this.requests = response.data.map((req: any) => ({
            ...req,
            created_at: new Date(req.created_at)
          }));
          this.dataSource.data = this.requests;
          
          // Set up filtering
          this.dataSource.filterPredicate = (data: MaintenanceRequest, filter: string) => {
            const searchStr = filter.toLowerCase();
            return (
              data.category.toLowerCase().includes(searchStr) ||
              data.description.toLowerCase().includes(searchStr) ||
              data.status.toLowerCase().includes(searchStr) ||
              data.id.toString().includes(searchStr)
            );
          };
        } else {
          this.errorMessage = response.message || 'No requests found';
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

  applyFilter(event: Event): void {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();

    if (this.dataSource.paginator) {
      this.dataSource.paginator.firstPage();
    }
  }

  toggleViewMode(): void {
    this.viewMode = this.viewMode === 'table' ? 'cards' : 'table';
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

  truncateDescription(description: string, maxLength: number = 100): string {
    if (description.length <= maxLength) {
      return description;
    }
    return description.substring(0, maxLength) + '...';
  }

  getRequestsByStatus(status: RequestStatus): MaintenanceRequest[] {
    return this.requests.filter(req => req.status === status);
  }

  viewDetails(request: MaintenanceRequest): void {
    // TODO: Implement detail view dialog
    console.log('View details for request:', request.id);
  }

  openMedia(url: string): void {
    window.open(url, '_blank');
  }
}

