import { Component } from '@angular/core';
import { NgIf } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AppHeaderComponent } from '../../shared/app-header/app-header.component';
import { ProjectNameComponent } from '../../shared/project-name/project-name.component';
import Swal from 'sweetalert2';
import { Router } from '@angular/router';
import { EmployeeService } from '../../service/employee.service';
import { MemberOfProject } from '../../shared/models/member.model';
import { Questionnaire,PathShow } from '../../shared/models/pilot-questionnaire.model';
import { PilotQuestionnaireService } from '../../service/pilot-questionnaire.service';
import { firstValueFrom } from 'rxjs';
import { QuestionnairSignOffService } from '../../service/questionnaire-sign-off.service';

@Component({
  selector: 'app-edit-qso',
  imports: [
    AppHeaderComponent,
    // NgIf,
    RouterModule,
    FormsModule,
    ProjectNameComponent
  ],
  templateUrl: './edit-qso.component.html',
  styleUrl: './edit-qso.component.css'
})
export class EditQsoComponent {
  PJName = '';
    PjID = '';
    isLoading: boolean = false;
    PMName = '';
    Role = '';
    memberData: MemberOfProject[] = [];
    selectedFile: File = {} as File;
    downloadURLs: string[] = [];
    questionnaire: Questionnaire = {} as Questionnaire;
    filePath = '';
    path : PathShow[] = [];
    pathShow : PathShow[] = [];
  
  
    constructor(
      private router: Router,
      private employee: EmployeeService,
      private pilotQuestionnaire: PilotQuestionnaireService,
      private questionnaireSignOff: QuestionnairSignOffService
    ) { }
  
  
    async ngOnInit() {
      this.isLoading = true;
      const PJName = localStorage.getItem('projectName');
      const PjID = localStorage.getItem('projectID');
      
      if (PJName){
        this.PJName = PJName;
      }
      if (PjID){
        this.PjID = PjID;
      } 
      await firstValueFrom(this.questionnaireSignOff.getSignOffDetailOnChange(this.PjID)).then( pts =>{
        this.questionnaire.detail_on_change = pts.detail_on_change;
      })
      await firstValueFrom(this.questionnaireSignOff.getQuestionnairSignOffInfo(this.PjID)).then( pts =>{
        this.pathShow = pts;
      })
      this.employee.getMemberOfPj(this.PjID).subscribe({
        next: res => {
          this.memberData = res;
          const poMember = this.memberData.find(member => member.position === 'PO');
            if (poMember) {
              this.PMName = poMember.firstname + ' ' + poMember.lastname; 
              this.Role = poMember.role;
            }
        }
      })
      setTimeout(() => {
            this.isLoading = false;
      }, 1000); // 2000 มิลลิวินาที = 2 วินาที
    }
  
    async sendEditQuestionnaireSignOff(){
  
      const checkIsSign = this.pathShow.some(pth => pth.is_sign === true);
      if (!checkIsSign) {
        Swal.fire({
          icon: "warning",
          text: "กรุณาเลือกไฟล์ sign off",
          showConfirmButton: false,
          timer: 2500
        });
      }else if (!this.questionnaire.detail_on_change){
        Swal.fire({
          icon: "warning",
          text: "กรุณาใส่รายละเอียดที่เปลี่ยนแปลง",
          showConfirmButton: false,
          timer: 2500
        });
      }else{
        await firstValueFrom(this.questionnaireSignOff.sendEditDetailOnChangeQuestionnairSignOff(this.PjID, this.questionnaire.detail_on_change));
        await firstValueFrom(this.questionnaireSignOff.sendEditQuestionnairSignOff(this.PjID, this.pathShow));
        Swal.fire({
          icon: "success",
          text: "แก้ไข Questionnair Sign Off เสร็จสิ้น",
          showConfirmButton: false,
          timer: 1500
        });
        this.router.navigate([`/dashboard/projects/${this.PjID}/summary/questionnaire-sign-off`]);
      }
    }
}
