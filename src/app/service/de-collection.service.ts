import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { DataCollection,SsAndFsResponses } from '../shared/models/data-collection.model';

@Injectable({
  providedIn: 'root'
})
export class DeCollectionService {

  private apiUrl = environment.apiURL; 
  constructor(private http: HttpClient) { }

  getDeCollectionInfo(project_id: string) {
  
    return this.http.get<DataCollection>(`${this.apiUrl}/miami-api/de-collection/${project_id}`);
  }
  getDeTasks(project_id: string) {
        
    return this.http.get<SsAndFsResponses[]>(`${this.apiUrl}/miami-api/de-collection/de-tasks/${project_id}`);
    
  }
  deCollectionStart(dataCollection: DataCollection) {
  
    return this.http.post<DataCollection>(`${this.apiUrl}/miami-api/de-collection/start`,dataCollection);
  }
  deCollectionCompleted(dataCollection: DataCollection) {
  
    return this.http.patch<DataCollection>(`${this.apiUrl}/miami-api/de-collection/completed`,dataCollection);
  }

}
