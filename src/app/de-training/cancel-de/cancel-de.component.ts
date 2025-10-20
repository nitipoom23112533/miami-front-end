import { Component } from '@angular/core';
import { AppHeaderComponent } from '../../shared/app-header/app-header.component';
import { ProjectNameComponent } from '../../shared/project-name/project-name.component';
import { NgIf } from '@angular/common';
import { RouterModule } from '@angular/router';
import dayjs from 'dayjs';
import { FormsModule } from '@angular/forms';
import { forkJoin } from 'rxjs';
import { MemberOfProject } from '../../shared/models/member.model';
import { EmployeeService } from '../../service/employee.service';
import { Questionnaire,PathShow } from '../../shared/models/pilot-questionnaire.model';
import Swal from 'sweetalert2';
import { Router } from '@angular/router';
import { DeTrainingService } from '../../service/de-training.service';

@Component({
  selector: 'app-cancel-de',
  imports: [
    AppHeaderComponent,
    ProjectNameComponent,
    NgIf,
    RouterModule,
    FormsModule
  ],
  templateUrl: './cancel-de.component.html',
  styleUrl: './cancel-de.component.css'
})
export class CancelDeComponent {
  PJName = '';
    PjID = '';
    isLoading: boolean = false;
    questionnaire : Questionnaire = {} as Questionnaire;
    memberData : MemberOfProject[] = []
    PMName = '';
    deName : string[] = [];
    Role = '';
    isEdit = false;
    isBypass = false;
    isCancel = false;
    pathShow : PathShow[] = [];
  
    constructor(
      private employeeService: EmployeeService
      ,private router: Router
      ,private deTrainingService: DeTrainingService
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
        
       PilotInfo: this.deTrainingService.getDeTrainingInfo(this.PjID),
        memberData: this.employeeService.getMemberOfPj(this.PjID)
  
      }).subscribe({
        next: ({ PilotInfo, memberData }) => {
          if (PilotInfo) {
            this.questionnaire = PilotInfo;
            this.pathShow = PilotInfo.file_path;
            this.questionnaire.meeting_date = dayjs(this.questionnaire.meeting_date).format('YYYY-MM-DD');
            this.isEdit = true;
            this.isBypass = this.questionnaire.is_bypass;
            this.isCancel = this.questionnaire.is_cancel;
          }
          this.memberData = memberData;
  
          const poMember = this.memberData.find(member => member.position === 'PO');
          if (poMember) {
            this.PMName = poMember.firstname + ' ' + poMember.lastname; 
            this.Role = poMember.role;
          }

          for (let member of this.memberData) {
            if (member.role === 'Senior Data Entry' || member.role === 'Data Entry') {
              this.deName.push(member.firstname + ' ' + member.lastname);
            }
          }
          if (this.deName.length > 0) {
              this.Role = "Data Entry Supervisor";
          }
          
          setTimeout(() => {
            this.isLoading = false;
          }, 1000); // 2000 มิลลิวินาที = 2 วินาที
        }
      })
    }
    cancelDeTraining(){
      this.questionnaire.project_id = this.PjID
            if (!this.questionnaire.note) {
               Swal.fire({
                        icon: "warning",
                        text: "กรุณากรอกหมายเหตุ",
                        showConfirmButton: false,
                        timer: 2500
                      });
            }else{
              Swal.fire({
                  html: `คุณต้องการยกเลิก Data Entry Training <br>โครงการ ${this.PJName}<br>หรือไม่`,
                  showCancelButton: true,
                  confirmButtonText: "ตกลง",
                  cancelButtonText: "ยกเลิก",
                  customClass: {
                    confirmButton: 'btn btn-success',
                    cancelButton: 'btn btn-light'
                    },
                }).then((result) => {
                  if (result.isConfirmed) {
                    this.isLoading = true;
                    this.deTrainingService.cancelDeTraining(this.questionnaire).subscribe
                    ({
                       next: res => {
                        Swal.fire({
                            icon: "success",
                            text: "ยกเลิกการ Training สำเร็จ",
                            showConfirmButton: false,
                            timer: 1500
                          });
                        this.router.navigate([`/dashboard/projects/${this.PjID}/summary/de-training`]);
                       }
                    })
                  }
                });
            }

    }

}
