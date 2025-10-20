import { Injectable } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { environment } from "../../environments/environment";
import { DataCollection } from "../shared/models/data-collection.model";

@Injectable({
    providedIn: 'root'
})
export class DataCollectionService{

    private apiUrl = environment.apiURL; 
    constructor(private http: HttpClient) { }
    dataCollectionStart(dataCollection: DataCollection) {

        return this.http.post<DataCollection>(`${this.apiUrl}/miami-api/data-collection/start`,dataCollection);
    }
    dataCollectionCompleted(dataCollection: DataCollection) {

        return this.http.patch<DataCollection>(`${this.apiUrl}/miami-api/data-collection/completed`,dataCollection);
    }
    getdataCollectionInfo(project_id: string) {

        return this.http.get<any>(`${this.apiUrl}/miami-api/data-collection/${project_id}`);
    }
    getDashboardLogs(project_id: string) {
        
        return this.http.get<any>(`${this.apiUrl}/miami-api/data-collection/dashboard-logs/${project_id}`);
    
    }
    getSsResponses(project_id: string) {
        
        return this.http.get<any>(`${this.apiUrl}/miami-api/data-collection/ss-responses/${project_id}`);
    
    }
    getFsResponses(project_id: string) {
        
        return this.http.get<any>(`${this.apiUrl}/miami-api/data-collection/fs-responses/${project_id}`);
    
    }

}