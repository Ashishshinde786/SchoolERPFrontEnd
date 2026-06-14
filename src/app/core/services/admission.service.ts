import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { ApiResponse, AdmissionApplication, AdmissionRequest, Student } from '../models/models';

@Injectable({ providedIn: 'root' })
export class AdmissionService {
  private readonly base = `${environment.services.admission}/api/admissions`;
  constructor(private http: HttpClient) {}

  apply(req: AdmissionRequest): Observable<ApiResponse<AdmissionApplication>> {
    return this.http.post<ApiResponse<AdmissionApplication>>(`${this.base}/apply`, req);
  }
  getAll(): Observable<ApiResponse<AdmissionApplication[]>> {
    return this.http.get<ApiResponse<AdmissionApplication[]>>(this.base);
  }
  getByStatus(status: string): Observable<ApiResponse<AdmissionApplication[]>> {
    return this.http.get<ApiResponse<AdmissionApplication[]>>(`${this.base}/status/${status}`);
  }
  getByYear(year: string): Observable<ApiResponse<AdmissionApplication[]>> {
    return this.http.get<ApiResponse<AdmissionApplication[]>>(`${this.base}/year/${year}`);
  }
  approve(id: number): Observable<ApiResponse<Student>> {
    return this.http.post<ApiResponse<Student>>(`${this.base}/${id}/approve`, {});
  }
  reject(id: number): Observable<ApiResponse<AdmissionApplication>> {
    return this.http.post<ApiResponse<AdmissionApplication>>(`${this.base}/${id}/reject`, {});
  }
  getAllStudents(): Observable<ApiResponse<Student[]>> {
    return this.http.get<ApiResponse<Student[]>>(`${this.base}/students`);
  }
  getStudentById(id: number): Observable<ApiResponse<Student>> {
    return this.http.get<ApiResponse<Student>>(`${this.base}/students/${id}`);
  }
  getStudentsByClass(classId: number): Observable<ApiResponse<Student[]>> {
    return this.http.get<ApiResponse<Student[]>>(`${this.base}/students/class/${classId}`);
  }
  getPendingCount(): Observable<ApiResponse<number>> {
    return this.http.get<ApiResponse<number>>(`${this.base}/stats/pending`);
  }
}
