import { Component } from '@angular/core';
import { AppHeaderComponent } from '../../shared/app-header/app-header.component';
import { ProjectNameComponent } from '../../shared/project-name/project-name.component';
import { NgFor, NgIf } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MeetingService } from '../../service/meeting.service';
import { Meeting } from '../../shared/models/meeting.model';
import dayjs from 'dayjs';
import { FormsModule } from '@angular/forms';
import { forkJoin } from 'rxjs';
import { MemberOfProject } from '../../shared/models/member.model';
import { EmployeeService } from '../../service/employee.service';
import Swal from 'sweetalert2';
import { Router } from '@angular/router';

@Component({
  selector: 'app-cancel-invite-meeting',
  imports: [
    AppHeaderComponent,
    ProjectNameComponent,
    NgIf,
    RouterModule,
    FormsModule
  ],
  templateUrl: './cancel-invite-meeting.component.html',
  styleUrl: './cancel-invite-meeting.component.css'
})
export class CancelInviteMeetingComponent {

  PJName = '';
    PjID = '';
    isLoading: boolean = false;
    meetingInfo : Meeting = {} as Meeting;
    memberData : MemberOfProject[] = [];
    PMName = '';
    Role = '';
    isEdit = false;
    isBypass = false;
  
  
    constructor(
      private meetingService: MeetingService
      ,private employeeService: EmployeeService
      ,private router: Router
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
        
        meetingInfo: this.meetingService.getMeetingInfo(this.PjID),
        memberData: this.employeeService.getMemberOfPj(this.PjID)
  
      }).subscribe({
        next: ({ meetingInfo, memberData }) => {
          if (meetingInfo) {
            this.meetingInfo = meetingInfo;
            this.meetingInfo.meeting_date = dayjs(this.meetingInfo.meeting_date).format('YYYY-MM-DD');
            this.isEdit = true;
            if (this.meetingInfo.is_bypass == true) {
              this.isBypass = true;
            }else{
              this.isBypass = false;
            }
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

    cancelMeeting(){
      this.meetingInfo.project_id = this.PjID
      if (!this.meetingInfo.note) {
         Swal.fire({
                  icon: "warning",
                  text: "กรุณากรอกหมายเหตุ",
                  showConfirmButton: false,
                  timer: 2500
                });
      }else{
        Swal.fire({
            html: `คุณต้องการยกเลิกการประชุมเพื่อแจ้งรายละเอียด<br>โครงการ ${this.PJName}<br>หรือไม่`,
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
              this.meetingService.cancelMeeting(this.meetingInfo).subscribe
              ({
                 next: res => {
                  Swal.fire({
                      icon: "success",
                      text: "ยกเลิกการประชุมสำเร็จ",
                      showConfirmButton: false,
                      timer: 1500
                    });
                  this.router.navigate([`/dashboard/projects/${this.PjID}/summary/meeting`]);
                 }
              })
            }
          });
      }
      
      
    }
}
