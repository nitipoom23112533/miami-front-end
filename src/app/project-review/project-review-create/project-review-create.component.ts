import { Component } from '@angular/core';
import { AppHeaderComponent } from '../../shared/app-header/app-header.component';
import { ProjectNameComponent } from '../../shared/project-name/project-name.component';
import { NgIf} from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import Swal from 'sweetalert2';
import { Router } from '@angular/router';
import { EmployeeService } from '../../service/employee.service';
import { MemberOfProject } from '../../shared/models/member.model';
import { firstValueFrom } from 'rxjs';
import { ProjectReview } from '../../shared/models/project-review.model';
import { ProjectReviewService } from '../../service/project-review.service';

@Component({
  selector: 'app-project-review-create',
  imports: [
    AppHeaderComponent,
    ProjectNameComponent,
    NgIf,
    RouterModule,
    FormsModule,
  ],
  templateUrl: './project-review-create.component.html',
  styleUrl: './project-review-create.component.css'
})
export class ProjectReviewCreateComponent {
  PJName = '';
  PjID = '';
  isLoading: boolean = false;
  PMName = '';
  Role = '';
  memberData: MemberOfProject[] = [];
  projectReview : ProjectReview = {} as ProjectReview;

  constructor(
    private router: Router,
    private employee: EmployeeService,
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

  async createProjectReview(){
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
          text: "กรุณาเลือรูปแบบการประชุม Project Review",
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
        await firstValueFrom(this.projectReviewService.createProjectReview(this.projectReview));
        Swal.fire({
          icon: "success",
          text: "กำหนดการประชุม Project Review เสร็จสิ้น",
          showConfirmButton: false,
          timer: 1500
        });
        this.router.navigate([`/dashboard/projects/${this.PjID}/summary/project-review`]);
    }
  }

  byPassProjectReview(){
    this.projectReview.project_id = this.PjID;
    if (!this.projectReview.note) {
      Swal.fire({
        icon: "warning",
        text: "กรุณากรอกหมายเหตุ",
        showConfirmButton: false,
        timer: 2500
      });
    }else{
      Swal.fire({
        html: `คุณต้องการข้ามการประชุม Project Review <br>โครงการ ${this.PJName}<br>หรือไม่`,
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
          this.projectReviewService.byPassProjectReview(this.projectReview).subscribe
          ({
            next: res => {
              Swal.fire({
                  icon: "success",
                  text: "ข้ามการประชุม Project Review เสร็จสิ้น",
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
