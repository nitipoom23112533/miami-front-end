import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { DataCollection,SsAndFsResponses } from '../shared/models/data-collection.model';


@Injectable({
  providedIn: 'root'
})
export class DaCollectionService {

  private apiUrl = environment.apiURL; 
  constructor(private http: HttpClient) { }

  getDaCollectionInfo(project_id: string) {
  
    return this.http.get<DataCollection>(`${this.apiUrl}/miami-api/da-collection/${project_id}`);
  }
  getDaTasks(project_id: string) {
        
    return this.http.get<SsAndFsResponses[]>(`${this.apiUrl}/miami-api/da-collection/da-tasks/${project_id}`);
    
  }
  daCollectionStart(dataCollection: DataCollection) {
  
    return this.http.post<DataCollection>(`${this.apiUrl}/miami-api/da-collection/start`,dataCollection);
  }
  daCollectionCompleted(dataCollection: DataCollection) {
  
    return this.http.patch<DataCollection>(`${this.apiUrl}/miami-api/da-collection/completed`,dataCollection);
  }

}
