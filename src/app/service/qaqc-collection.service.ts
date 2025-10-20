import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { DataCollection } from '../shared/models/data-collection.model';


@Injectable({
  providedIn: 'root'
})
export class QaqcCollectionService {

  private apiUrl = environment.apiURL; 
  constructor(private http: HttpClient) { }
  qaQcCollectionStart(dataCollection: DataCollection) {
  
    return this.http.post<DataCollection>(`${this.apiUrl}/miami-api/qaqc-collection/start`,dataCollection);
  }
  qaQcCollectionCompleted(dataCollection: DataCollection) {
  
    return this.http.patch<DataCollection>(`${this.apiUrl}/miami-api/qaqc-collection/completed`,dataCollection);
  }
  getQaqcCollectionInfo(project_id: string) {
  
    return this.http.get<any>(`${this.apiUrl}/miami-api/qaqc-collection/${project_id}`);
  }
  getFsResponsesQaqc(project_id: string) {
        
    return this.http.get<any>(`${this.apiUrl}/miami-api/qaqc-collection/fs-responses-qaqc/${project_id}`);
    
  }
}
