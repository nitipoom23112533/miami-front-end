import { Injectable } from "@angular/core";
import { HttpClient} from "@angular/common/http";
import { environment } from "../../environments/environment";
import { Questionnaire,PathShow,Path } from "../shared/models/pilot-questionnaire.model";


@Injectable({
    providedIn: 'root'
})
export class RevisedQuestionnaireService {

    private apiUrl = environment.apiURL; 
    constructor(private http: HttpClient) { }

    getRevisedQuestionnaireInfo(project_id: string) {

        return this.http.get<any>(`${this.apiUrl}/miami-api/revised-questionnaire/${project_id}`);
    }
    getRevisedQuestionnaireDetailOnChange(project_id: string) {

        return this.http.get<any>(`${this.apiUrl}/miami-api/revised-questionnaire/detail-on-change/${project_id}`);
    }
    sendRevisedDetail(questionnaire: Questionnaire ){
        return this.http.post<Questionnaire>(`${this.apiUrl}/miami-api/revised-questionnaire/create-detail`,questionnaire);
    }
    sendRevisedQuestionnaire(project_id :string,path_detail :Path[]) {
        const reviseQ = {
            project_id: project_id,
            file_path: path_detail
        }
        return this.http.post<any>(`${this.apiUrl}/miami-api/revised-questionnaire/create-question`,reviseQ);
    }
}