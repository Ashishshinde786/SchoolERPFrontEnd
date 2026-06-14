import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import {
  ApiResponse,
  Exam,
  ExamRequest,
  StudentMark,
  StudentMarkRequest,
  Result,
} from '../models/models';

@Injectable({ providedIn: 'root' })
export class ExamService {
  private readonly base = `${environment.services.exam}/api/exams`;
  constructor(private http: HttpClient) {}

  createExam(req: ExamRequest): Observable<ApiResponse<Exam>> {
    return this.http.post<ApiResponse<Exam>>(this.base, req);
  }
  getAllExams(): Observable<ApiResponse<Exam[]>> {
    return this.http.get<ApiResponse<Exam[]>>(this.base);
  }
  getExamById(id: number): Observable<ApiResponse<Exam>> {
    return this.http.get<ApiResponse<Exam>>(`${this.base}/${id}`);
  }
  getExamsByYear(year: string): Observable<ApiResponse<Exam[]>> {
    return this.http.get<ApiResponse<Exam[]>>(`${this.base}/year/${year}`);
  }
  addMark(req: StudentMarkRequest): Observable<ApiResponse<StudentMark>> {
    return this.http.post<ApiResponse<StudentMark>>(`${this.base}/marks`, req);
  }
  getMarksByStudent(studentId: number): Observable<ApiResponse<StudentMark[]>> {
    return this.http.get<ApiResponse<StudentMark[]>>(`${this.base}/marks/student/${studentId}`);
  }
  getMarksByExam(examId: number): Observable<ApiResponse<StudentMark[]>> {
    return this.http.get<ApiResponse<StudentMark[]>>(`${this.base}/marks/exam/${examId}`);
  }
  generateResult(studentId: number, examId: number): Observable<ApiResponse<Result>> {
    return this.http.post<ApiResponse<Result>>(
      `${this.base}/results/generate/${studentId}/${examId}`,
      {},
    );
  }
  getAllResultsByStudent(studentId: number): Observable<ApiResponse<Result[]>> {
    return this.http.get<ApiResponse<Result[]>>(`${this.base}/results/student/${studentId}`);
  }
  getAllResults(): Observable<ApiResponse<Result[]>> {
    return this.http.get<ApiResponse<Result[]>>(`${this.base}/results`);
  }
}
