import { Injectable } from "@angular/core";
import { HttpClient,HttpParams } from "@angular/common/http";
import { environment } from "../../environments/environment";
import { Questionnaire,Path } from "../shared/models/pilot-questionnaire.model";


@Injectable({
    providedIn: 'root'
})
export class PilotQuestionnaireService {

    private apiUrl = environment.apiURL; 
    constructor(private http: HttpClient) { }

    sendInviteQuestionnaire(questionnaire: Questionnaire) {
            
        return this.http.post<Questionnaire>(`${this.apiUrl}/miami-api/pilot-questionnaire/inform`,questionnaire);
    }
    
    byPassPilot(questionnaire: Questionnaire){
        return this.http.post<Questionnaire>(`${this.apiUrl}/miami-api/pilot-questionnaire/bypass`,questionnaire);
    }
    getPilotQuestionnaireInfo(project_id: string) {

        return this.http.get<any>(`${this.apiUrl}/miami-api/pilot-questionnaire/${project_id}`);
    }
    sendEditDetail(questionnaire: Questionnaire) {

        return this.http.patch<Questionnaire>(`${this.apiUrl}/miami-api/pilot-questionnaire/edit-detail`,questionnaire);
    
    }
    cancelPilotQuestionnaire(questionnaire: Questionnaire){
    
        return this.http.patch<Questionnaire>(`${this.apiUrl}/miami-api/pilot-questionnaire/cancel`,questionnaire);
    
    }
    sendEditQuestionnaire(questionnaire: Questionnaire ){
        return this.http.patch<Questionnaire>(`${this.apiUrl}/miami-api/pilot-questionnaire/edit-questionnaire`,questionnaire);
    }
    pathPilotQuestionnaire(project_id: string,file_path: Path[]){
        const paths = {
            project_id: project_id,
            file_path: file_path

        };
        return this.http.post<any>(`${this.apiUrl}/miami-api/pilot-questionnaire/path`,paths);
    }
    updatePathPilotQuestionnaire(project_id: string,file_path: Path[]){
        const paths = {
            project_id: project_id,
            file_path: file_path

        };
        return this.http.post<any>(`${this.apiUrl}/miami-api/pilot-questionnaire/update-path`,paths);
    }
}