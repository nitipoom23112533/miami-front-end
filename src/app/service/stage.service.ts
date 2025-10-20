import { Injectable } from "@angular/core";
import { HttpClient,HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { ProjectData,Project } from "../shared/models/project.model";
import { environment } from "../../environments/environment";


@Injectable({
    providedIn: 'root'
})
export class StageService {

    private apiUrl = environment.apiURL; 
    constructor(private http: HttpClient) { }

    getStage(project_id: string ){
        
        return this.http.get<any>(`${this.apiUrl}/miami-api/stage/${project_id}`)
    }

}
