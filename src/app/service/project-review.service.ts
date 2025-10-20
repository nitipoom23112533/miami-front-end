import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { ProjectReview } from '../shared/models/project-review.model';


@Injectable({
  providedIn: 'root'
})
export class ProjectReviewService {

  private apiUrl = environment.apiURL; 
  constructor(private http: HttpClient) { }

  getProjectReview(project_id: string) {
    return this.http.get<ProjectReview>(`${this.apiUrl}/miami-api/project-review/${project_id}`);

  }
  createProjectReview(projectReview: ProjectReview) {
    return this.http.post<ProjectReview>(`${this.apiUrl}/miami-api/project-review/create`,projectReview);

  }
  editProjectReview(projectReview: ProjectReview) {
    return this.http.patch<ProjectReview>(`${this.apiUrl}/miami-api/project-review/edit`,projectReview);

  }
  cancelProjectReview(projectReview: ProjectReview){
    return this.http.patch<ProjectReview>(`${this.apiUrl}/miami-api/project-review/cancel`,projectReview);
      
  }
  byPassProjectReview(projectReview: ProjectReview){
    return this.http.post<ProjectReview>(`${this.apiUrl}/miami-api/project-review/bypass`,projectReview);

  }
}
