import { Component } from '@angular/core';
import { NgIf } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { MemberOfProject } from '../../shared/models/member.model';
import { EmployeeService } from '../../service/employee.service';
import { forkJoin } from 'rxjs';
import dayjs from 'dayjs';
import Swal from 'sweetalert2';
import { Router } from '@angular/router';
import { ProjectReview } from '../../shared/models/project-review.model';
import { ProjectReviewService } from '../../service/project-review.service';
import { ProjectNameComponent } from '../../shared/project-name/project-name.component';
import { AppHeaderComponent } from '../../shared/app-header/app-header.component';


@Component({
  selector: 'app-project-review-edit',
  imports: [
    NgIf,
    FormsModule,
    RouterModule,
    AppHeaderComponent,
    ProjectNameComponent
  ],
  templateUrl: './project-review-edit.component.html',
  styleUrl: './project-review-edit.component.css'
})
export class ProjectReviewEditComponent {
  PJName = '';
    PjID = '';
    isLoading: boolean = false;
    memberData : MemberOfProject[] = []
    PMName = '';
    Role = '';
    isEdit = false;
    projectReview : ProjectReview = {} as ProjectReview;
    

    constructor(
        private employeeService: EmployeeService,
        private router: Router,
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
  
      editProjectReview(){
        this.projectReview.project_id = this.PjID;
        if (!this.projectReview.meeting_date || !this.projectReview.meeting_time) {
                Swal.fire({
                  icon: "warning",
                  text: "กรุณากรอกวันที่และเวลา",
                  showConfirmButton: false,
                  timer: 2500
                });
              
            }else if (this.projectReview.is_onsite && !this.projectReview.is_room1 && !this.projectReview.is_room2 && !this.projectReview.is_room3 && !this.projectReview.is_room4 && !this.projectReview.is_other){
               Swal.fire({
                  icon: "warning",
                  text: "กรุณาเลือกสถานที่",
                  showConfirmButton: false,
                  timer: 2500
                });
            }else if(!this.projectReview.is_onsite && !this.projectReview.is_online){
              Swal.fire({
                  icon: "warning",
                  text: "กรุณาเลือรูปแบบการประชุม",
                  showConfirmButton: false,
                  timer: 2500
                });
            }else if(this.projectReview.is_online && !this.projectReview.ms_link){
                Swal.fire({
                          icon: "warning",
                          text: "กรุณาใส่ Link MS Teams",
                          showConfirmButton: false,
                          timer: 2500
                        });
            }else{
                this.isLoading = true;
                this.projectReviewService.editProjectReview(this.projectReview).subscribe({
                  next: re =>{
                    Swal.fire({
                      icon: "success",
                      text: "เปลี่ยนแปลงการประชุม Project Review เสร็จสิ้น",
                      showConfirmButton: false,
                      timer: 1500
                    });
                
                    this.router.navigate([`/dashboard/projects/${this.PjID}/summary/project-review`]);
                  }
                })
            }
      }

}
