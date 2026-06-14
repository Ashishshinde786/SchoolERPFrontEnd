import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import {
  ApiResponse,
  FeeStructure,
  FeeStructureRequest,
  StudentFee,
  AssignFeeRequest,
  Payment,
  PaymentRequest,
} from '../models/models';

@Injectable({ providedIn: 'root' })
export class FeeService {
  private readonly base = `${environment.services.fee}/api/fees`;
  constructor(private http: HttpClient) {}

  createFeeStructure(req: FeeStructureRequest): Observable<ApiResponse<FeeStructure>> {
    return this.http.post<ApiResponse<FeeStructure>>(`${this.base}/structures`, req);
  }
  getAllFeeStructures(): Observable<ApiResponse<FeeStructure[]>> {
    return this.http.get<ApiResponse<FeeStructure[]>>(`${this.base}/structures`);
  }
  getFeeStructureById(id: number): Observable<ApiResponse<FeeStructure>> {
    return this.http.get<ApiResponse<FeeStructure>>(`${this.base}/structures/${id}`);
  }
  assignFee(req: AssignFeeRequest): Observable<ApiResponse<StudentFee>> {
    return this.http.post<ApiResponse<StudentFee>>(`${this.base}/assign`, req);
  }
  payFee(req: PaymentRequest): Observable<ApiResponse<Payment>> {
    return this.http.post<ApiResponse<Payment>>(`${this.base}/pay`, req);
  }
  getStudentFees(studentId: number): Observable<ApiResponse<StudentFee[]>> {
    return this.http.get<ApiResponse<StudentFee[]>>(`${this.base}/student/${studentId}`);
  }
  getStudentFeesByYear(studentId: number, year: string): Observable<ApiResponse<StudentFee[]>> {
    return this.http.get<ApiResponse<StudentFee[]>>(
      `${this.base}/student/${studentId}/year/${year}`,
    );
  }
  getUnpaidFees(studentId: number): Observable<ApiResponse<StudentFee[]>> {
    return this.http.get<ApiResponse<StudentFee[]>>(`${this.base}/student/${studentId}/unpaid`);
  }
  getAllPayments(): Observable<ApiResponse<Payment[]>> {
    return this.http.get<ApiResponse<Payment[]>>(`${this.base}/payments`);
  }
  getStudentPayments(studentId: number): Observable<ApiResponse<Payment[]>> {
    return this.http.get<ApiResponse<Payment[]>>(`${this.base}/payments/student/${studentId}`);
  }
  getUnpaidCount(): Observable<ApiResponse<number>> {
    return this.http.get<ApiResponse<number>>(`${this.base}/stats/unpaid-count`);
  }
}
