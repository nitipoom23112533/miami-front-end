import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { Questionnaire } from '../shared/models/pilot-questionnaire.model';
import { Path } from '../shared/models/pilot-questionnaire.model';



@Injectable({
  providedIn: 'root'
})
export class DeTrainingService {

  private apiUrl = environment.apiURL; 
  constructor(private http: HttpClient) { }

  sendInviteDeTraining(questionnaire: Questionnaire) {
                
    return this.http.post<Questionnaire>(`${this.apiUrl}/miami-api/de-training/create`,questionnaire);
  }
  pathDeTraining(project_id: string,file_path: Path[]){
      const paths = {
        project_id: project_id,
        file_path: file_path
    
      };
    return this.http.post<any>(`${this.apiUrl}/miami-api/de-training/path`,paths);
  }
  updatePathDeTraining(project_id: string,file_path: Path[]){
    const paths = {
        project_id: project_id,
        file_path: file_path

    };
    return this.http.patch<any>(`${this.apiUrl}/miami-api/de-training/update-path`,paths);
  }
  getDeTrainingInfo(project_id: string) {

    return this.http.get<any>(`${this.apiUrl}/miami-api/de-training/${project_id}`);
  }
  sendEditDeTraining(questionnaire: Questionnaire) {

    return this.http.patch<Questionnaire>(`${this.apiUrl}/miami-api/de-training/edit-detail`,questionnaire);
    
  }
  sendEditDeQuestionnaire(questionnaire: Questionnaire ){
    return this.http.patch<Questionnaire>(`${this.apiUrl}/miami-api/de-training/edit-questionnaire`,questionnaire);
  }
  cancelDeTraining(questionnaire: Questionnaire){
    
     return this.http.patch<Questionnaire>(`${this.apiUrl}/miami-api/de-training/cancel`,questionnaire);
    
  }
  byPassDeTraining(questionnaire: Questionnaire){
    return this.http.post<Questionnaire>(`${this.apiUrl}/miami-api/de-training/bypass`,questionnaire);
  }
}
