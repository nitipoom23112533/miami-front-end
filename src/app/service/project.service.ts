import { Injectable } from "@angular/core";
import { HttpClient,HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { ProjectData } from "../shared/models/project.model";
import { environment } from "../../environments/environment";


@Injectable({
    providedIn: 'root'
})
export class ProjectService {

    private apiUrl = environment.apiURL; 
    constructor(private http: HttpClient) { }
    
    getProjects(status = 'active'): Observable<ProjectData[]> {
        const params = new HttpParams().set('status',status);
        return this.http.get<any>(`${this.apiUrl}/miami-api/project/getproject`, { params });
    }
    createMemberAndStage(ProjectData: ProjectData){
        return this.http.post<ProjectData>(`${this.apiUrl}/miami-api/project/create-member-and-stage`,ProjectData)
    }
}