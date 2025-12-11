import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { TechnicianDashboardComponent } from './components/technician-dashboard/technician-dashboard.component';
import { TechnicianGuard } from '../shared/guards/technician.guard';

const routes: Routes = [
  {
    path: '',
    redirectTo: 'dashboard',
    pathMatch: 'full'
  },
  {
    path: 'dashboard',
    component: TechnicianDashboardComponent,
    canActivate: [TechnicianGuard]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class TechnicianRoutingModule { }

