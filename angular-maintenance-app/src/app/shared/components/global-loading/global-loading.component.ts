import { Component, OnInit } from '@angular/core';
import { LoadingService } from '../../services/loading.service';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-global-loading',
  template: `
    <div class="global-loading-overlay" *ngIf="loading$ | async">
      <div class="loading-content">
        <mat-spinner diameter="60"></mat-spinner>
        <p class="loading-text">Loading...</p>
      </div>
    </div>
  `,
  styles: [`
    .global-loading-overlay {
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background-color: rgba(0, 0, 0, 0.5);
      display: flex;
      justify-content: center;
      align-items: center;
      z-index: 9999;
      backdrop-filter: blur(2px);
    }

    .loading-content {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 16px;
      background-color: white;
      padding: 32px;
      border-radius: 8px;
      box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    }

    .loading-text {
      margin: 0;
      font-size: 16px;
      font-weight: 500;
      color: #333;
    }

    ::ng-deep .global-loading-overlay mat-spinner {
      --mdc-circular-progress-active-indicator-color: #1e88e5;
    }
  `],
  standalone: false
})
export class GlobalLoadingComponent implements OnInit {
  loading$: Observable<boolean>;

  constructor(private loadingService: LoadingService) {
    this.loading$ = this.loadingService.loading$;
  }

  ngOnInit(): void {
    // Component initialization
  }
}

