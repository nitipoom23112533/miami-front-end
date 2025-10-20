import { Injectable } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { environment } from "../../environments/environment";

@Injectable({
    providedIn: 'root'
})
export class EmployeeService{

    private apiUrl = environment.apiURL; 
    constructor(private http: HttpClient) { }
    getAllEmployee(){
        return this.http.get<any>(`${this.apiUrl}/miami-api/member/employee`);
    }
    getMemberOfPj(PjID: string) {
        return this.http.get<any>(`${this.apiUrl}/miami-api/member/membersOfPj/${PjID}`);
    
    }
    addMember(project_id: string, uid: string[]) {
        const member = {
            project_id: project_id,
            uid: uid
        };
        return this.http.post<any>(`${this.apiUrl}/miami-api/member/addMember`, member);
    }
    ConfirmMember(PjID: string, PjName: string) {
        
        return this.http.post<any>(`${this.apiUrl}/miami-api/member/comfirmMember/${PjID}`,{PjName:PjName})
    }

}