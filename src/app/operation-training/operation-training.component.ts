import { Component } from '@angular/core';
import { AppHeaderComponent } from '../shared/app-header/app-header.component';
import { ProjectNameComponent } from '../shared/project-name/project-name.component';
import { RouterModule } from '@angular/router';
import dayjs from 'dayjs';
import { FormsModule } from '@angular/forms';
import { forkJoin } from 'rxjs';
import { MemberOfProject } from '../shared/models/member.model';
import { EmployeeService } from '../service/employee.service';
import { OperationTrainingService } from '../service/operation-training.service';
import { Training } from '../shared/models/operation-training.model';
import { PathShow } from '../shared/models/pilot-questionnaire.model';
import { firstValueFrom } from 'rxjs';




@Component({
  selector: 'app-operation-training',
  imports: [
    AppHeaderComponent,
    ProjectNameComponent,
    RouterModule,
    FormsModule
],
  templateUrl: './operation-training.component.html',
  styleUrl: './operation-training.component.css'
})
export class OperationTrainingComponent {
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
    pathShow : PathShow[] = [];

  
    constructor(
      private employeeService: EmployeeService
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
        
       PilotInfo: this.operationTraining.getTrainingInfo(this.PjID),
        memberData: this.employeeService.getMemberOfPj(this.PjID)
  
      }).subscribe({
        next: ({ PilotInfo, memberData }) => {
          if (PilotInfo) {
            this.training = PilotInfo;
            this.pathShow = this.training.file_path;
            this.training.meeting_date = dayjs(this.training.meeting_date).format('YYYY-MM-DD');
            this.isEdit = true;
            this.isBypass = this.training.is_bypass;
            this.isCancel = this.training.is_cancel;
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
}
