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
import { ProjectReviewService } from '../service/project-review.service';
import { ProjectReview } from '../shared/models/project-review.model';


@Component({
  selector: 'app-project-review',
  imports: [
    AppHeaderComponent,
    ProjectNameComponent,
    NgIf,
    CommonModule,
    RouterModule,
    FormsModule

  ],
  templateUrl: './project-review.component.html',
  styleUrl: './project-review.component.css'
})
export class ProjectReviewComponent {
    PJName = '';
    PjID = '';
    isLoading: boolean = false;
    memberData : MemberOfProject[] = [];
    projectReview : ProjectReview = {} as ProjectReview;
    PMName = '';
    Role = '';
    isEdit = false;
    isBypass = false;
    isCancel = false;
  
    constructor(
      private employeeService: EmployeeService,
      private projectReviewService: ProjectReviewService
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
        
       projectReviewInfo: this.projectReviewService.getProjectReview(this.PjID),
        memberData: this.employeeService.getMemberOfPj(this.PjID)
  
      }).subscribe({
        next: ({ projectReviewInfo, memberData }) => {
          if (projectReviewInfo) {
            this.projectReview = projectReviewInfo;
            this.projectReview.meeting_date = dayjs(this.projectReview.meeting_date).format('YYYY-MM-DD');
            this.isEdit = true;
            this.isBypass = this.projectReview.is_bypass;
            this.isCancel = this.projectReview.is_cancel;
          }
          console.log(this.isBypass);
          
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
