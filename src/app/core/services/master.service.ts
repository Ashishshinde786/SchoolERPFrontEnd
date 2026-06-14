import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import {
  ApiResponse,
  MasterType,
  MasterTypeRequest,
  MasterData,
  MasterDataRequest,
} from '../models/models';

@Injectable({ providedIn: 'root' })
export class MasterService {
  private readonly base = `${environment.services.master}/api/master`;
  constructor(private http: HttpClient) {}

  createMasterType(req: MasterTypeRequest): Observable<ApiResponse<MasterType>> {
    return this.http.post<ApiResponse<MasterType>>(`${this.base}/master-types`, req);
  }
  getMasterTypes(): Observable<ApiResponse<MasterType[]>> {
    return this.http.get<ApiResponse<MasterType[]>>(`${this.base}/master-types`);
  }
  getMasterTypeById(id: number): Observable<ApiResponse<MasterType>> {
    return this.http.get<ApiResponse<MasterType>>(`${this.base}/master-types/${id}`);
  }
  createMasterData(req: MasterDataRequest): Observable<ApiResponse<MasterData>> {
    return this.http.post<ApiResponse<MasterData>>(`${this.base}/master-data`, req);
  }
  getMasterDataByType(id: number): Observable<ApiResponse<MasterData[]>> {
    return this.http.get<ApiResponse<MasterData[]>>(`${this.base}/master-data/type/${id}`);
  }
  getMasterDataByCode(code: string): Observable<ApiResponse<MasterData[]>> {
    return this.http.get<ApiResponse<MasterData[]>>(`${this.base}/master-data/code/${code}`);
  }
}
