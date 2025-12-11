import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../../shared/services/auth.service';
import { UserRole } from '../../../shared/models/user.model';
import { filter, take } from 'rxjs/operators';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent implements OnInit {
  loginForm!: FormGroup;
  isLoading = false;
  errorMessage = '';
  hidePassword = true;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(8)]]
    });
  }

  onSubmit(): void {
    if (this.loginForm.valid) {
      this.isLoading = true;
      this.errorMessage = '';

      this.authService.login(this.loginForm.value).subscribe({
        next: (response: any) => {
          console.log('Login component received response:', response);
          if (response.success && response.user) {
            // Give the observables time to propagate
            setTimeout(() => {
              this.isLoading = false;
              console.log('Navigating by role:', response.user.role);
              this.navigateByRole(response.user.role);
            }, 50);
          } else {
            this.errorMessage = 'Login failed - Invalid response';
            this.isLoading = false;
          }
        },
        error: (error: any) => {
          console.error('Login error:', error);
          this.errorMessage = error.error?.message || 'Login failed';
          this.isLoading = false;
        }
      });
    }
  }

  private navigateByRole(role?: UserRole): void {
    switch (role) {
      case UserRole.RESIDENT:
        this.router.navigate(['/maintenance/new']);
        break;
      case UserRole.TECHNICIAN:
        this.router.navigate(['/technician/dashboard']);
        break;
      case UserRole.ADMIN:
        this.router.navigate(['/admin/dashboard']);
        break;
      default:
        this.router.navigate(['/auth/login']);
    }
  }
}

