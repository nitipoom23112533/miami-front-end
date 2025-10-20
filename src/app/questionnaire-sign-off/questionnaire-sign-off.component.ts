import { Component } from '@angular/core';
import { AppHeaderComponent } from '../shared/app-header/app-header.component';
import { RouterModule } from '@angular/router';
import { ProjectNameComponent } from '../shared/project-name/project-name.component';
import { Router } from '@angular/router';
import { EmployeeService } from '../service/employee.service';
import { MemberOfProject } from '../shared/models/member.model';
import { Questionnaire,PathShow } from '../shared/models/pilot-questionnaire.model';
import { firstValueFrom } from 'rxjs';
import { QuestionnairSignOffService } from '../service/questionnaire-sign-off.service';
import { NgIf } from '@angular/common';
import { FormsModule } from '@angular/forms';



@Component({
  selector: 'app-questionnaire-sign-off',
  imports: [
    AppHeaderComponent,
    RouterModule,
    ProjectNameComponent,
    NgIf,
    FormsModule
  ],
  templateUrl: './questionnaire-sign-off.component.html',
  styleUrl: './questionnaire-sign-off.component.css'
})
export class QuestionnaireSignOffComponent {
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


}
