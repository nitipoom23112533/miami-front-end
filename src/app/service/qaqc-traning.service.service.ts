import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { Questionnaire,Path } from '../shared/models/pilot-questionnaire.model';


@Injectable({
  providedIn: 'root'
})
export class QaqcTraningServiceService {

  private apiUrl = environment.apiURL; 
  constructor(private http: HttpClient) { }
  getQaqcTrainingInfo(project_id: string) {

    return this.http.get<any>(`${this.apiUrl}/miami-api/qaqc-training/${project_id}`);
  }

  sendInviteQaqcTraining(questionnaire: Questionnaire) {
              
    return this.http.post<Questionnaire>(`${this.apiUrl}/miami-api/qaqc-training/create`,questionnaire);
  }
  sendEditQaqcTraining(questionnaire: Questionnaire) {

    return this.http.patch<Questionnaire>(`${this.apiUrl}/miami-api/qaqc-training/edit-detail`,questionnaire);
    
  }
  sendEditQaqcQuestionnaire(questionnaire: Questionnaire ){
    return this.http.patch<Questionnaire>(`${this.apiUrl}/miami-api/qaqc-training/edit-questionnaire`,questionnaire);
  }
  pathQaqcTraining(project_id: string,file_path: Path[]){
    const paths = {
      project_id: project_id,
      file_path: file_path
  
    };
    return this.http.post<any>(`${this.apiUrl}/miami-api/qaqc-training/path`,paths);
  }
  updatePathQaqcTraining(project_id: string,file_path: Path[]){
    const paths = {
        project_id: project_id,
        file_path: file_path

    };
    return this.http.post<any>(`${this.apiUrl}/miami-api/qaqc-training/update-path`,paths);
  }
  cancelQaqcTraining(questionnaire: Questionnaire){
    
     return this.http.patch<Questionnaire>(`${this.apiUrl}/miami-api/qaqc-training/cancel`,questionnaire);
    
  }
  byPassQaqcTraining(questionnaire: Questionnaire){
    return this.http.post<Questionnaire>(`${this.apiUrl}/miami-api/qaqc-training/bypass`,questionnaire);
  }
}

