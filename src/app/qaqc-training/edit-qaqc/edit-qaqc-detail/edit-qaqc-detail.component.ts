import { Component } from '@angular/core';
import { NgIf } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { MemberOfProject } from '../../../shared/models/member.model';
import { EmployeeService } from '../../../service/employee.service';
import { forkJoin } from 'rxjs';
import dayjs from 'dayjs';
import Swal from 'sweetalert2';
import { Router } from '@angular/router';
import { Questionnaire,PathShow } from '../../../shared/models/pilot-questionnaire.model';
import { QaqcTraningServiceService } from '../../../service/qaqc-traning.service.service';

@Component({
  selector: 'app-edit-qaqc-detail',
  imports: [
    NgIf,
    FormsModule,
    RouterModule,
  ],
  templateUrl: './edit-qaqc-detail.component.html',
  styleUrl: './edit-qaqc-detail.component.css'
})
export class EditQaqcDetailComponent {
    PJName = '';
    PjID = '';
    isLoading: boolean = false;
    memberData : MemberOfProject[] = []
    PMName = '';
    qaqcName : string[] = [];
    Role = '';
    isEdit = false;
    questionnaire : Questionnaire = {} as Questionnaire;
    path : PathShow[] = [];
    

    constructor(
        private employeeService: EmployeeService
        ,private router: Router
        ,private qaqcTraningService: QaqcTraningServiceService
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
          
          pilotQuestionnaireInfo: this.qaqcTraningService.getQaqcTrainingInfo(this.PjID),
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
            for (let member of this.memberData) {
              if (member.role === 'QC Manager' || member.role === 'QA Manager') {
                this.qaqcName.push(member.firstname + ' ' + member.lastname);
              }
            }
            if (this.qaqcName.length > 0) {
                this.Role = "QA/QC Supervisor";
            }
            
            setTimeout(() => {
              this.isLoading = false;
            }, 1000); // 2000 มิลลิวินาที = 2 วินาที
          }
        })
      }
  
      sendEditDetailQaqc(){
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
                this.qaqcTraningService.sendEditQaqcTraining(this.questionnaire).subscribe({
                  next: re =>{
                    Swal.fire({
                      icon: "success",
                      text: "เปลี่ยนแปลงการประชุมเสร็จสิ้น",
                      showConfirmButton: false,
                      timer: 1500
                    });
                
                    this.router.navigate([`/dashboard/projects/${this.PjID}/summary/qaqc-training`]);
                  }
                })
            }
      }
}
