import { Injectable } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { environment } from "../../environments/environment";
import { Meeting } from "../shared/models/meeting.model";

@Injectable({
    providedIn: 'root'
})
export class MeetingService {

    private apiUrl = environment.apiURL; 
    constructor(private http: HttpClient) { }
  
    addMember(project_id: string, uid: string[]) {
        const member = {
            project_id: project_id,
            uid: uid
        };
        return this.http.post<any>(`${this.apiUrl}/miami-api/member/addMember`, member);
    }
    
    sendInvite(meeting: Meeting) {
        
        return this.http.post<Meeting>(`${this.apiUrl}/miami-api/meeting/invite`,meeting);
    }

    sendEditInvite(meeting: Meeting) {
        return this.http.patch<Meeting>(`${this.apiUrl}/miami-api/meeting/edit`,meeting);

    }

    getMeetingInfo(project_id: string) {

        return this.http.get<any>(`${this.apiUrl}/miami-api/meeting/${project_id}`);
    }
    byPass(meeting: Meeting){
        return this.http.post<Meeting>(`${this.apiUrl}/miami-api/meeting/bypass`,meeting);
    }
    cancelMeeting(meeting: Meeting){
        return this.http.patch<Meeting>(`${this.apiUrl}/miami-api/meeting/cancel`,meeting);

    }




}