import { Component, OnInit, HostListener, ChangeDetectorRef } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { AuthService } from './shared/services/auth.service';
import { Observable } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { User } from './shared/models/user.model';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit {
  title = 'Maintenance Tracking System';
  currentUser: User | null = null;
  isAuthenticated: boolean = false;
  userRole: string | null = null;
  pageTitle: string = 'Dashboard';
  isMobile: boolean = false;

  constructor(
    public authService: AuthService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {
    this.checkScreenSize();
    this.updateAuthState();
  }

  ngOnInit(): void {
    // Subscribe to auth changes
    this.authService.currentUser$.subscribe(user => {
      this.currentUser = user;
      this.userRole = user?.role || null;
      this.isAuthenticated = !!user;
      console.log('AppComponent - Auth state updated:', { user: user?.email, role: this.userRole, authenticated: this.isAuthenticated });
    });

    // Update page title based on route
    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd)
    ).subscribe(() => {
      this.updatePageTitle();
    });
  }
  
  private updateAuthState(): void {
    this.currentUser = this.authService.getCurrentUser();
    this.isAuthenticated = this.authService.isLoggedIn();
    this.userRole = this.currentUser?.role || null;
    console.log('AppComponent - Initial auth state:', { user: this.currentUser?.email, authenticated: this.isAuthenticated });
  }

  @HostListener('window:resize', ['$event'])
  onResize(event: any) {
    this.checkScreenSize();
  }

  checkScreenSize(): void {
    this.isMobile = window.innerWidth < 768;
  }

  updatePageTitle(): void {
    const url = this.router.url;
    if (url.includes('/maintenance/new')) {
      this.pageTitle = 'New Maintenance Request';
    } else if (url.includes('/maintenance/history')) {
      this.pageTitle = 'Request History';
    } else if (url.includes('/technician/dashboard')) {
      this.pageTitle = 'Technician Dashboard';
    } else if (url.includes('/admin/dashboard')) {
      this.pageTitle = 'Admin Dashboard';
    } else if (url.includes('/auth/login')) {
      this.pageTitle = 'Login';
    } else {
      this.pageTitle = 'Dashboard';
    }
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/auth/login']);
  }
}

