import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AuthGuard } from './shared/guards/auth.guard';
import { ResidentGuard } from './shared/guards/resident.guard';
import { TechnicianGuard } from './shared/guards/technician.guard';
import { AdminGuard } from './shared/guards/admin.guard';

const routes: Routes = [
  {
    path: '',
    redirectTo: '/auth/login',
    pathMatch: 'full'
  },
  {
    path: 'auth',
    loadChildren: () => import('./auth/auth.module').then(m => m.AuthModule)
  },
  {
    path: 'resident',
    loadChildren: () => import('./resident/resident.module').then(m => m.ResidentModule),
    canActivate: [ResidentGuard]
  },
  {
    path: 'maintenance',
    loadChildren: () => import('./resident/resident.module').then(m => m.ResidentModule),
    canActivate: [ResidentGuard]
  },
  {
    path: 'technician',
    loadChildren: () => import('./technician/technician.module').then(m => m.TechnicianModule),
    canActivate: [TechnicianGuard]
  },
  {
    path: 'admin',
    loadChildren: () => import('./admin/admin.module').then(m => m.AdminModule),
    canActivate: [AdminGuard]
  },
  {
    path: '**',
    redirectTo: '/auth/login'
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }

