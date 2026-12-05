import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { URL_SERVICIOS } from '@core/models/config';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProjectService {

  urlBaseServices: string = URL_SERVICIOS;

  constructor(private readonly http: HttpClient) {}

  createProject(projectData: any): Observable<any> {
    const endpoint = `${this.urlBaseServices}/api/proyectos`;
    return this.http.post<any>(endpoint, projectData);
  }

  updateProject(projectId: number, projectData: any): Observable<any> {
    const endpoint = `${this.urlBaseServices}/api/proyectos/update/${projectId}`;
    return this.http.put<any>(endpoint, projectData);
  }

  deleteProject(projectId: number): Observable<any> {
    const endpoint = `${this.urlBaseServices}/api/proyectos/delete/${projectId}`;
    return this.http.delete<any>(endpoint);
  }

  getAllProjects(filters?: any): Observable<any> {
    const endpoint = `${this.urlBaseServices}/api/proyectos`;
    let params = new HttpParams();

    if (filters?.name) {
      params = params.set('nombre', filters.name);
    }
    if (filters?.administrador_id) {
      params = params.set('administrador_id', filters.administrador_id);
    }

    return this.http.get<any>(endpoint, { params });
  }

  // Trae un proyecto con su administrador y sus usuarios asignados
  getProjectById(projectId: number): Observable<any> {
    const endpoint = `${this.urlBaseServices}/api/proyectos/${projectId}`;
    return this.http.get<any>(endpoint);
  }

  assignUser(projectId: number, userId: number): Observable<any> {
    const endpoint = `${this.urlBaseServices}/api/proyectos/${projectId}/usuarios`;
    return this.http.post<any>(endpoint, { usuario_id: userId });
  }

  removeUser(projectId: number, userId: number): Observable<any> {
    const endpoint = `${this.urlBaseServices}/api/proyectos/${projectId}/usuarios/${userId}`;
    return this.http.delete<any>(endpoint);
  }

  getAllAdministrator(): Observable<any> {
    const endpoint = `${this.urlBaseServices}/api/users/rol/1`;
    return this.http.get<any>(endpoint);
  }
}