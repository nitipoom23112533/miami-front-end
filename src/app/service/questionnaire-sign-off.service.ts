import { Injectable } from "@angular/core";
import { HttpClient} from "@angular/common/http";
import { environment } from "../../environments/environment";
import { Questionnaire,PathShow,Path } from "../shared/models/pilot-questionnaire.model";


@Injectable({
    providedIn: 'root'
})
export class QuestionnairSignOffService {

    private apiUrl = environment.apiURL; 
    constructor(private http: HttpClient) { }

    getQuestionnairSignOffInfo(project_id: string) {

        return this.http.get<any>(`${this.apiUrl}/miami-api/questionnaire-sign-off/${project_id}`);
    }
     getSignOffDetailOnChange(project_id: string) {

        return this.http.get<any>(`${this.apiUrl}/miami-api/questionnaire-sign-off/detail-on-change/${project_id}`);
    }
    sendQuestionnairSignOff(project_id :string,path_detail :PathShow[]) {
        const questSO = {
            project_id: project_id,
            file_path: path_detail
        }
        return this.http.patch<any>(`${this.apiUrl}/miami-api/questionnaire-sign-off/create`,questSO);
    }

    sendEditQuestionnairSignOff(project_id :string,path_detail :PathShow[]) {
        const questSO = {
            project_id: project_id,
            file_path: path_detail
        }
        return this.http.patch<any>(`${this.apiUrl}/miami-api/questionnaire-sign-off/edit`,questSO);
    }
    sendEditDetailOnChangeQuestionnairSignOff(project_id :string,detail :string) {
        const detail_on_change = {
            project_id: project_id,
            detail_on_change: detail
        }
        return this.http.patch<any>(`${this.apiUrl}/miami-api/questionnaire-sign-off/edit-detail-on-change`,detail_on_change);
    }
    sendQuestionnairSignOffFileNull(project_id :string,path_detail :Path[]) {
            const signOff = {
                project_id: project_id,
                file_path: path_detail
            }
            return this.http.post<any>(`${this.apiUrl}/miami-api/questionnaire-sign-off/create-questionnaire-sign-off`,signOff);
        }
    sendEditQuestionnairSignOffFileNull(project_id :string,path_detail :Path[]) {
            const signOff = {
                project_id: project_id,
                file_path: path_detail
            }
            return this.http.post<any>(`${this.apiUrl}/miami-api/questionnaire-sign-off/edit-questionnaire-sign-off`,signOff);
        }
    
    
}