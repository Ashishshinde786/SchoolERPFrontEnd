import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import {
  ApiResponse,
  AcademicYear,
  AcademicYearRequest,
  Course,
  CourseRequest,
  AcademicClass,
  ClassRequest,
  Section,
  SectionRequest,
  Subject,
  SubjectRequest,
} from '../models/models';

@Injectable({ providedIn: 'root' })
export class AcademicService {
  private readonly base = `${environment.services.academic}/api/academic`;
  constructor(private http: HttpClient) {}

  createYear(req: AcademicYearRequest): Observable<ApiResponse<AcademicYear>> {
    return this.http.post<ApiResponse<AcademicYear>>(`${this.base}/years`, req);
  }
  getYears(): Observable<ApiResponse<AcademicYear[]>> {
    return this.http.get<ApiResponse<AcademicYear[]>>(`${this.base}/years`);
  }

  createCourse(req: CourseRequest): Observable<ApiResponse<Course>> {
    return this.http.post<ApiResponse<Course>>(`${this.base}/courses`, req);
  }
  getCourses(): Observable<ApiResponse<Course[]>> {
    return this.http.get<ApiResponse<Course[]>>(`${this.base}/courses`);
  }
  getCourseById(id: number): Observable<ApiResponse<Course>> {
    return this.http.get<ApiResponse<Course>>(`${this.base}/courses/${id}`);
  }

  createClass(req: ClassRequest): Observable<ApiResponse<AcademicClass>> {
    return this.http.post<ApiResponse<AcademicClass>>(`${this.base}/classes`, req);
  }
  getClasses(): Observable<ApiResponse<AcademicClass[]>> {
    return this.http.get<ApiResponse<AcademicClass[]>>(`${this.base}/classes`);
  }
  getClassesByCourse(courseId: number): Observable<ApiResponse<AcademicClass[]>> {
    return this.http.get<ApiResponse<AcademicClass[]>>(`${this.base}/courses/${courseId}/classes`);
  }

  createSection(req: SectionRequest): Observable<ApiResponse<Section>> {
    return this.http.post<ApiResponse<Section>>(`${this.base}/sections`, req);
  }
  getSections(): Observable<ApiResponse<Section[]>> {
    return this.http.get<ApiResponse<Section[]>>(`${this.base}/sections`);
  }
  getSectionsByClass(classId: number): Observable<ApiResponse<Section[]>> {
    return this.http.get<ApiResponse<Section[]>>(`${this.base}/classes/${classId}/sections`);
  }

  createSubject(req: SubjectRequest): Observable<ApiResponse<Subject>> {
    return this.http.post<ApiResponse<Subject>>(`${this.base}/subjects`, req);
  }
  getSubjects(): Observable<ApiResponse<Subject[]>> {
    return this.http.get<ApiResponse<Subject[]>>(`${this.base}/subjects`);
  }
  getSubjectsByClass(classId: number): Observable<ApiResponse<Subject[]>> {
    return this.http.get<ApiResponse<Subject[]>>(`${this.base}/classes/${classId}/subjects`);
  }
}
