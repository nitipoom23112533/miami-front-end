import { Injectable } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { environment } from "../../environments/environment";
import { Training,Path } from "../shared/models/operation-training.model";

@Injectable({
    providedIn: 'root'
})
export class OperationTrainingService {

    private apiUrl = environment.apiURL; 
    constructor(private http: HttpClient) { }

    sendInviteOperationTraining(training: Training) {
        return this.http.post<Training>(`${this.apiUrl}/miami-api/operation-training/invite`,training);
    }
    byPassTraining(training: Training){
        return this.http.post<Training>(`${this.apiUrl}/miami-api/operation-training/bypass`,training);
    }
    getPilotQuestionnaireInfoIsSign(project_id: string) {

        return this.http.get<any>(`${this.apiUrl}/miami-api/operation-training/is-sign/${project_id}`);
    }
    getTrainingInfo(project_id: string) {

        return this.http.get<any>(`${this.apiUrl}/miami-api/operation-training/${project_id}`);
    }
    sendEditDetailOT(training: Training) {

        return this.http.patch<Training>(`${this.apiUrl}/miami-api/operation-training/edit-detail`,training);
    
    }
    sendEditDetailOnChangeOT(training: Training) {

        return this.http.patch<Training>(`${this.apiUrl}/miami-api/operation-training/edit-detail-on-change`,training);
    
    }
    updatePathOperationTraining(project_id: string,file_path: Path[]){
        const paths = {
            project_id: project_id,
            file_path: file_path
            };
        return this.http.post<any>(`${this.apiUrl}/miami-api/operation-training/edit-question`,paths);
    }

    cancelTraining(training: Training){
    
        return this.http.patch<Training>(`${this.apiUrl}/miami-api/operation-training/cancel`,training);
    
    }


}