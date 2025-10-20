import { Component } from '@angular/core';
import { NgFor, NgIf } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { Meeting } from '../../../shared/models/meeting.model';
import { MemberOfProject } from '../../../shared/models/member.model';
import { MeetingService } from '../../../service/meeting.service';
import { EmployeeService } from '../../../service/employee.service';
import { forkJoin } from 'rxjs';
import dayjs from 'dayjs';
import Swal from 'sweetalert2';
import { Router } from '@angular/router';
import { Questionnaire,Path,PathShow } from '../../../shared/models/pilot-questionnaire.model';
import { PilotQuestionnaireService } from '../../../service/pilot-questionnaire.service';




@Component({
  selector: 'app-edit-detail',
  imports: [
    RouterModule
    ,FormsModule
    ,NgIf
  ],
  templateUrl: './edit-detail.component.html',
  styleUrl: './edit-detail.component.css'
})
export class EditDetailComponent {
    PJName = '';
    PjID = '';
    isLoading: boolean = false;
    memberData : MemberOfProject[] = []
    PMName = '';
    Role = '';
    isEdit = false;
    questionnaire : Questionnaire = {} as Questionnaire;
    path : PathShow[] = [];
    

    constructor(
        private employeeService: EmployeeService
        ,private router: Router
        ,private pilotQuestionnaire: PilotQuestionnaireService
    ) { }
  
    ngOnInit() {
        this.isLoading = true;
        const PJName = localStorage.getItem('projectName');
        const PjID = localStorage.getItem('projectID');
        
        if (PJName){
          this.PJName = PJName;
        }
        if (PjID){
          this.PjID = PjID;
        }
        forkJoin({
          
          pilotQuestionnaireInfo: this.pilotQuestionnaire.getPilotQuestionnaireInfo(this.PjID),
          memberData: this.employeeService.getMemberOfPj(this.PjID)
    
        }).subscribe({
          next: ({ pilotQuestionnaireInfo, memberData }) => {
            if (pilotQuestionnaireInfo) {
              this.questionnaire = pilotQuestionnaireInfo;
              this.path = pilotQuestionnaireInfo.file_path;
              this.questionnaire.meeting_date = dayjs(this.questionnaire.meeting_date).format('YYYY-MM-DD');
              this.isEdit = true;
            }
            this.memberData = memberData;
    
            const poMember = this.memberData.find(member => member.position === 'PO');
            if (poMember) {
              this.PMName = poMember.firstname + ' ' + poMember.lastname;
              this.Role = poMember.role;
            }
            
            setTimeout(() => {
              this.isLoading = false;
            }, 1000); // 2000 มิลลิวินาที = 2 วินาที
          }
        })
      }
  
      sendEditDetail(){
        this.questionnaire.project_id = this.PjID;
        if (!this.questionnaire.meeting_date || !this.questionnaire.meeting_time) {
                Swal.fire({
                  icon: "warning",
                  text: "กรุณากรอกวันที่และเวลา",
                  showConfirmButton: false,
                  timer: 2500
                });
              
            }else if (this.questionnaire.is_onsite && !this.questionnaire.is_room1 && !this.questionnaire.is_room2 && !this.questionnaire.is_room3 && !this.questionnaire.is_room4 && !this.questionnaire.is_other){
               Swal.fire({
                  icon: "warning",
                  text: "กรุณาเลือกสถานที่",
                  showConfirmButton: false,
                  timer: 2500
                });
            }else if(!this.questionnaire.is_onsite && !this.questionnaire.is_online){
              Swal.fire({
                  icon: "warning",
                  text: "กรุณาเลือรูปแบบการประชุม",
                  showConfirmButton: false,
                  timer: 2500
                });
            }else if(this.questionnaire.is_online && !this.questionnaire.ms_link){
                Swal.fire({
                          icon: "warning",
                          text: "กรุณาใส่ Link MS Teams",
                          showConfirmButton: false,
                          timer: 2500
                        });
            }else{
                this.isLoading = true;
                this.pilotQuestionnaire.sendEditDetail(this.questionnaire).subscribe({
                  next: re =>{
                    Swal.fire({
                      icon: "success",
                      text: "เปลี่ยนแปลงการประชุมเสร็จสิ้น",
                      showConfirmButton: false,
                      timer: 1500
                    });
                
                    this.router.navigate([`/dashboard/projects/${this.PjID}/summary/pilot-questionnaire`]);
                  }
                })
            }
        
        
      }
  
}
