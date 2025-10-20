import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { RsPc } from '../shared/models/rs-pc.model';

@Injectable({
  providedIn: 'root'
})
export class ReportSubmissionService {
  private apiUrl = environment.apiURL; 
  constructor(private http: HttpClient) { }

  getRsPcInfo(project_id: string) {
    return this.http.get<RsPc>(`${this.apiUrl}/miami-api/report-submission-project-close/${project_id}`);
  }

  rsPcCreate(rsPc: RsPc) {
    
    return this.http.post<RsPc>(`${this.apiUrl}/miami-api/report-submission-project-close/create`,rsPc);
  }
  rsPcUpdate(rsPc: RsPc) {
    return this.http.patch<RsPc>(`${this.apiUrl}/miami-api/report-submission-project-close/update`,rsPc);
  }
  

}
