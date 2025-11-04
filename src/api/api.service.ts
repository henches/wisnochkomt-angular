import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';


@Injectable({ providedIn: 'root' })
export class ApiService {
  private apiUrl = 'http://127.0.0.1:5000';

  constructor(private http: HttpClient) {}

  getExpressions(): Observable<any> {
    return this.http.get(`${this.apiUrl}/expressions`);
  }

  createExpressions(user: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/users`, user);
  }
}
