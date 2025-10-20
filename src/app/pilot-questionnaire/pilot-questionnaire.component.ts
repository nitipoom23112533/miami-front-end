import { Component } from '@angular/core';
import { AppHeaderComponent } from '../shared/app-header/app-header.component';
import { ProjectNameComponent } from '../shared/project-name/project-name.component';
import { NgIf,CommonModule  } from '@angular/common';
import { RouterModule } from '@angular/router';
import dayjs from 'dayjs';
import { FormsModule } from '@angular/forms';
import { forkJoin } from 'rxjs';
import { MemberOfProject } from '../shared/models/member.model';
import { EmployeeService } from '../service/employee.service';
import { PilotQuestionnaireService } from '../service/pilot-questionnaire.service';
import { Questionnaire,Path,PathShow } from '../shared/models/pilot-questionnaire.model';


@Component({
  selector: 'app-pilot-questionnaire',
  imports: [
    AppHeaderComponent,
    ProjectNameComponent,
    NgIf,
    RouterModule
    ,FormsModule,
    CommonModule


  ],
  templateUrl: './pilot-questionnaire.component.html',
  styleUrl: './pilot-questionnaire.component.css'
})
export class PilotQuestionnaireComponent {
  PJName = '';
  PjID = '';
  isLoading: boolean = false;
  questionnaire : Questionnaire = {} as Questionnaire;
  memberData : MemberOfProject[] = [];
  path : PathShow[] = [];
  PMName = '';
  Role = '';
  isEdit = false;
  isBypass = false;
  isCancel = false;

  constructor(
    private employeeService: EmployeeService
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
      
     PilotInfo: this.pilotQuestionnaire.getPilotQuestionnaireInfo(this.PjID),
      memberData: this.employeeService.getMemberOfPj(this.PjID)

    }).subscribe({
      next: ({ PilotInfo, memberData }) => {
        if (PilotInfo) {
          this.questionnaire = PilotInfo;
          this.path = PilotInfo.file_path;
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
        
        setTimeout(() => {
          this.isLoading = false;
        }, 1000); // 2000 มิลลิวินาที = 2 วินาที
      }
    })
  }

}
