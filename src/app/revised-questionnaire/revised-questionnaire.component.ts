import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AppHeaderComponent } from '../shared/app-header/app-header.component';
import { RouterModule } from '@angular/router';
import { ProjectNameComponent } from '../shared/project-name/project-name.component';
import { MemberOfProject } from '../shared/models/member.model';
import { EmployeeService } from '../service/employee.service';
import { Questionnaire,PathShow } from '../shared/models/pilot-questionnaire.model';
import { firstValueFrom } from 'rxjs';
import { RevisedQuestionnaireService } from '../service/revised-questionnaire.service';




@Component({
  selector: 'app-revised-questionnaire',
  imports: [
    CommonModule,
    FormsModule,
    AppHeaderComponent,
    RouterModule,
    ProjectNameComponent

  ],
  templateUrl: './revised-questionnaire.component.html',
  styleUrl: './revised-questionnaire.component.css'
})
export class RevisedQuestionnaireComponent {

    PJName = '';
    PjID = '';
    isLoading: boolean = false;
    questionnaire : Questionnaire = {} as Questionnaire;
    memberData : MemberOfProject[] = []
    PMName = '';
    Role = '';
    filePath = '';
    pathShow : PathShow[] = [];
    detailOnChange : string = '';

    constructor(
      private employeeService: EmployeeService
      ,private revisedQuestionnaireService: RevisedQuestionnaireService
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
      this.employeeService.getMemberOfPj(this.PjID).subscribe({
        next: res => {
          this.memberData = res;
          const poMember = this.memberData.find(member => member.position === 'PO');
          if (poMember) {
            this.PMName = poMember.firstname + ' ' + poMember.lastname; 
            this.Role = poMember.role;
          }
          
        }
      })
      await firstValueFrom(this.revisedQuestionnaireService.getRevisedQuestionnaireDetailOnChange(this.PjID)).then( pts =>{
        this.detailOnChange = pts.detail_on_change;
      }) 
      await firstValueFrom(this.revisedQuestionnaireService.getRevisedQuestionnaireInfo(this.PjID)).then( pts =>{
        for (let revised of pts) {
          if (revised.is_revised === true) {
            this.pathShow.push(revised);
          }
        }
        setTimeout(() => {
          this.isLoading = false;
        }, 1000); // 2000 มิลลิวินาที = 2 วินาที
      })
    }


}
