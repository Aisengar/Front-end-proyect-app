
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { URL_SERVICIOS } from '@core/models/config';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UsersService {

  urlBaseServices: string = URL_SERVICIOS;

  constructor(private readonly http: HttpClient) { }

  createUser(userData: any): Observable<any> {
    const endpoint = `${this.urlBaseServices}/api/users/create`;
    return this.http.post<any>(endpoint, userData);
  }

  updateUser(userId: number, userData: any): Observable<any> {
    const endpoint = `${this.urlBaseServices}/api/users/update/${userId}`;
    return this.http.put<any>(endpoint, userData);
  }

  deleteUser(userId: number): Observable<any> {
    const endpoint = `${this.urlBaseServices}/api/users/delete/${userId}`;
    return this.http.delete<any>(endpoint);
  }

  getAllUserByAdministrator(): Observable<any> {
    const endpoint = `${this.urlBaseServices}/api/users`;
    return this.http.get<any>(endpoint);
  }

  getAllAdministrator(): Observable<any> {
    const endpoint = `${this.urlBaseServices}/api/users/rol/1`;
    return this.http.get<any>(endpoint);
  }

  getAllUsers(): Observable<any> {
    const endpoint = `${this.urlBaseServices}/api/users/rol/2`;
    return this.http.get<any>(endpoint);
  }

}
