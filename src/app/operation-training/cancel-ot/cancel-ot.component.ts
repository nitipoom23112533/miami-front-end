import { Component } from '@angular/core';
import { AppHeaderComponent } from '../../shared/app-header/app-header.component';
import { ProjectNameComponent } from '../../shared/project-name/project-name.component';
import { RouterModule } from '@angular/router';
import dayjs from 'dayjs';
import { FormsModule } from '@angular/forms';
import { forkJoin } from 'rxjs';
import { MemberOfProject } from '../../shared/models/member.model';
import { EmployeeService } from '../../service/employee.service';
import { PilotQuestionnaireService } from '../../service/pilot-questionnaire.service';
import Swal from 'sweetalert2';
import { Router } from '@angular/router';
import { OperationTrainingService } from '../../service/operation-training.service';
import { Training } from '../../shared/models/operation-training.model';

@Component({
  selector: 'app-cancel-ot',
  imports: [
    AppHeaderComponent,
    ProjectNameComponent,
    RouterModule,
    FormsModule
],
  templateUrl: './cancel-ot.component.html',
  styleUrl: './cancel-ot.component.css'
})
export class CancelOtComponent {
  PJName = '';
      PjID = '';
      isLoading: boolean = false;
      training : Training = {} as Training;
      memberData : MemberOfProject[] = [];
      PMName = '';
      Role = '';
      isEdit = false;
      isBypass = false;
      isCancel = false;
    
      constructor(
        private employeeService: EmployeeService
        ,private pilotQuestionnaire: PilotQuestionnaireService
        ,private router: Router
        ,private operationTraining: OperationTrainingService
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
          
         TrainingInfo: this.operationTraining.getTrainingInfo(this.PjID),
          memberData: this.employeeService.getMemberOfPj(this.PjID)    
        }).subscribe({
          next: ({ TrainingInfo, memberData }) => {
            if (TrainingInfo) {
              this.training = TrainingInfo;
              this.training.meeting_date = dayjs(this.training.meeting_date).format('YYYY-MM-DD');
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
      cancelTraining(){
        this.training.project_id = this.PjID
              if (!this.training.note) {
                 Swal.fire({
                          icon: "warning",
                          text: "กรุณากรอกหมายเหตุ",
                          showConfirmButton: false,
                          timer: 2500
                        });
              }else{
                Swal.fire({
                    html: `คุณต้องการยกเลิกการ Training <br>โครงการ ${this.PJName}<br>หรือไม่`,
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
                      this.operationTraining.cancelTraining(this.training).subscribe
                      ({
                         next: res => {
                          Swal.fire({
                              icon: "success",
                              text: "ยกเลิกการ Training สำเร็จ",
                              showConfirmButton: false,
                              timer: 1500
                            });
                          this.router.navigate([`/dashboard/projects/${this.PjID}/summary/operation-training`]);
                         }
                      })
                    }
                  });
              }
  
      }

}
