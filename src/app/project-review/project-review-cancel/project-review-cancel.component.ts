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
import Swal from 'sweetalert2';
import { Router } from '@angular/router';
import { ProjectReviewService } from '../../service/project-review.service';
import { ProjectReview } from '../../shared/models/project-review.model';

@Component({
  selector: 'app-project-review-cancel',
  imports: [
    AppHeaderComponent,
    ProjectNameComponent,
    NgIf,
    RouterModule,
    FormsModule
  ],
  templateUrl: './project-review-cancel.component.html',
  styleUrl: './project-review-cancel.component.css'
})
export class ProjectReviewCancelComponent {
  PJName = '';
    PjID = '';
    isLoading: boolean = false;
    memberData : MemberOfProject[] = []
    PMName = '';
    Role = '';
    isEdit = false;
    isBypass = false;
    isCancel = false;
    projectReview : ProjectReview = {} as ProjectReview;
  
    constructor(
      private employeeService: EmployeeService
      ,private router: Router
      ,private projectReviewService: ProjectReviewService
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
    cancelProjectReview(){
      this.projectReview.project_id = this.PjID
            if (!this.projectReview.note) {
               Swal.fire({
                        icon: "warning",
                        text: "กรุณากรอกหมายเหตุ",
                        showConfirmButton: false,
                        timer: 2500
                      });
            }else{
              Swal.fire({
                  html: `คุณต้องการยกเลิกการ Project Review <br>โครงการ ${this.PJName}<br>หรือไม่`,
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
                    this.projectReviewService.cancelProjectReview(this.projectReview).subscribe
                    ({
                       next: res => {
                        Swal.fire({
                            icon: "success",
                            text: "ยกเลิกการประชุม project-review สำเร็จ",
                            showConfirmButton: false,
                            timer: 1500
                          });
                        this.router.navigate([`/dashboard/projects/${this.PjID}/summary/project-review`]);
                       }
                    })
                  }
                });
            }

    }
}
