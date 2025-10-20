import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AppHeaderComponent } from '../shared/app-header/app-header.component';
import { RouterModule } from '@angular/router';
import { ProjectNameComponent } from '../shared/project-name/project-name.component';
import { EmployeeService } from '../service/employee.service';
import { MemberOfProject } from '../shared/models/member.model';
import { firstValueFrom } from 'rxjs';
import Swal from 'sweetalert2';
import dayjs from 'dayjs';
import { ReportSubmissionService } from '../service/report-submission.service';
import { RsPc } from '../shared/models/rs-pc.model';

@Component({
  selector: 'app-project-close',
  imports: [
    CommonModule,
    FormsModule,
    AppHeaderComponent,
    RouterModule,
    ProjectNameComponent,
  ],
  templateUrl: './project-close.component.html',
  styleUrl: './project-close.component.css'
})
export class ProjectCloseComponent {
  PJName = '';
    PjID = '';
    isLoading: boolean = false;
    isShow : boolean = false;
    Role = '';
    PMName = '';
    memberData : MemberOfProject[] = [];
    rspc: RsPc = {} as RsPc;
  
    constructor(
      private employeeService: EmployeeService,
      private reportSubmissionService: ReportSubmissionService
  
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
          await firstValueFrom(this.reportSubmissionService.getRsPcInfo(this.PjID)).then( res => {
            if (res) {
              this.rspc = res;
              this.isShow = (this.rspc.close_date) ? true : false;
              this.rspc.close_date = dayjs(this.rspc.close_date).format('YYYY-MM-DD');
            }
          })
          await firstValueFrom(this.employeeService.getMemberOfPj(this.PjID)).then( res => {
            this.memberData = res;

            const poMember = this.memberData.find(member => member.position === 'PO');
            if (poMember) {
              this.PMName = poMember.firstname + ' ' + poMember.lastname; 
              this.Role = poMember.role;
            }
          })
          
          setTimeout(() => {
            this.isLoading = false;
          }, 1000); // 2000 มิลลิวินาที = 2 วินาที
        }
  
    async projectClose(){
      this.rspc.project_id = this.PjID;
            if (!this.rspc.close_date) {
              Swal.fire({
                icon: "warning",
                text: "กรุณาเลือกวันที่ปิดโครงการ",
                showConfirmButton: false,
                timer: 2500
              });
            }else{
              this.isLoading = true;
              await firstValueFrom(this.reportSubmissionService.rsPcUpdate(this.rspc));
              Swal.fire({
                icon: "success",
                text: "โครงการเสร็จสิ้น",
                showConfirmButton: false,
                timer: 700
              }).then(() => {
                window.location.reload();
              });
            }
    }

}
