import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom, map } from 'rxjs';
import { environment } from '../../environments/environment';



@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private apiUrl = environment.apiURL; 
  private userApiURL = environment.userApiURL;

  constructor(private http: HttpClient) {}

  saveToken(token: string) {
    localStorage.setItem('authToken', token);
  }

  getToken() {
    return localStorage.getItem('authToken');
  }

  saveprojectName(name: string) {
    localStorage.setItem('projectName', name);
  }

  getProjectName() {
    return localStorage.getItem('projectName');
  }

  saveprojectID(id: number) {
    localStorage.setItem('projectID', id.toString());
  }

  getProjectID() {
    return localStorage.getItem('projectID');
  }

  clearToken() {
    localStorage.removeItem('authToken');
  }
  
  verifyToken(token: string): Promise<boolean> {
    return firstValueFrom(this.http.post<{ valid: boolean }>(`${this.userApiURL}/auth/validate-token`, { token, appName: 'miami' })
      .pipe(
        map(x => x.valid)
      ));
  }
 
  
}
