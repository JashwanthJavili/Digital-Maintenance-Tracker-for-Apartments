import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { MaintenanceRequestComponent } from './components/maintenance-request/maintenance-request.component';
import { RequestHistoryComponent } from './components/request-history/request-history.component';
import { ResidentGuard } from '../shared/guards/resident.guard';

const routes: Routes = [
  {
    path: '',
    redirectTo: 'new',
    pathMatch: 'full'
  },
  {
    path: 'new',
    component: MaintenanceRequestComponent,
    canActivate: [ResidentGuard]
  },
  {
    path: 'history',
    component: RequestHistoryComponent,
    canActivate: [ResidentGuard]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ResidentRoutingModule { }

