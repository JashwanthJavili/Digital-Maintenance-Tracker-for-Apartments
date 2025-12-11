import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { MaintenanceRequest, CreateRequestDto, UpdateStatusDto, AssignTechnicianDto } from '../models/request.model';

@Injectable({
  providedIn: 'root'
})
export class RequestService {
  private readonly API_URL = 'http://localhost:3000';

  constructor(
    private http: HttpClient
  ) {}

  createRequest(data: CreateRequestDto): Observable<any> {
    return this.http.post(`${this.API_URL}/requests/create`, data);
  }

  getRequestsByResident(residentId: number): Observable<any> {
    return this.http.get(`${this.API_URL}/requests/byResident/${residentId}`);
  }

  getRequestsByTechnician(technicianId: number): Observable<any> {
    return this.http.get(`${this.API_URL}/requests/byTechnician/${technicianId}`);
  }

  updateStatus(data: UpdateStatusDto): Observable<any> {
    return this.http.put(`${this.API_URL}/requests/updateStatus`, data);
  }

  assignTechnician(data: AssignTechnicianDto): Observable<any> {
    return this.http.put(`${this.API_URL}/requests/assignTechnician`, data);
  }

  getAllRequests(): Observable<any> {
    return this.http.get(`${this.API_URL}/requests/all`);
  }

  getRequestsByStatus(status: string): Observable<any> {
    return this.http.get(`${this.API_URL}/requests/byStatus/${status}`);
  }
}

