import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { User } from '../models/user.model';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private readonly API_URL = 'http://localhost:3000';

  constructor(
    private http: HttpClient
  ) {}

  getTechnicians(): Observable<any> {
    return this.http.get(`${this.API_URL}/users/technicians`);
  }
}

