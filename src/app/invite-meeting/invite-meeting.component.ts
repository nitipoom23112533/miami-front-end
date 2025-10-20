import { Component } from '@angular/core';
import { AppHeaderComponent } from '../shared/app-header/app-header.component';
import { ProjectNameComponent } from '../shared/project-name/project-name.component';
import {NgIf } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MeetingService } from '../service/meeting.service';
import { Meeting } from '../shared/models/meeting.model';
import { FormsModule } from '@angular/forms';
import Swal from 'sweetalert2';
import { Router } from '@angular/router';
import { EmployeeService } from '../service/employee.service';
import { MemberOfProject } from '../shared/models/member.model';



@Component({
  selector: 'app-invite-meeting',
  imports: [
    AppHeaderComponent,
    ProjectNameComponent,
    NgIf,
    RouterModule,
    FormsModule
  ],
  templateUrl: './invite-meeting.component.html',
  styleUrl: './invite-meeting.component.css'
})
export class InviteMeetingComponent {

  PJName = '';
  PjID = '';
  isLoading: boolean = false;
  PMName = '';
  Role = '';
  memberData: MemberOfProject[] = [];

  meetingInfo: Meeting = {} as Meeting;
  constructor(
    private meeting: MeetingService,
    private router: Router,
    private employee: EmployeeService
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

  sendInviteMeeting(){
    this.meetingInfo.project_id = this.PjID;
    if (!this.meetingInfo.meeting_date || !this.meetingInfo.meeting_time) {
        Swal.fire({
          icon: "warning",
          text: "กรุณากรอกวันที่และเวลา",
          showConfirmButton: false,
          timer: 2500
        });
      
    }else if (this.meetingInfo.is_onsite && !this.meetingInfo.is_room1 && !this.meetingInfo.is_room2 && !this.meetingInfo.is_room3 && !this.meetingInfo.is_room4 && !this.meetingInfo.is_other){
       Swal.fire({
          icon: "warning",
          text: "กรุณาเลือกสถานที่",
          showConfirmButton: false,
          timer: 2500
        });
    }else if(!this.meetingInfo.is_onsite && !this.meetingInfo.is_online){
      Swal.fire({
          icon: "warning",
          text: "กรุณาเลือรูปแบบการประชุม",
          showConfirmButton: false,
          timer: 2500
        });
    }else if(this.meetingInfo.is_online && !this.meetingInfo.ms_link){
        Swal.fire({
                  icon: "warning",
                  text: "กรุณาใส่ Link MS Teams",
                  showConfirmButton: false,
                  timer: 2500
                });
    }else{
        this.isLoading = true;
        this.meeting.sendInvite(this.meetingInfo).subscribe({
            next: re =>{
              Swal.fire({
                icon: "success",
                text: "กำหนดการประชุมเสร็จสิ้น",
                showConfirmButton: false,
                timer: 1500
              });

              this.router.navigate([`/dashboard/projects/${this.PjID}/summary/meeting`]);
            }
        })
    }
  }

  byPassMeeting(){
    this.meetingInfo.project_id = this.PjID;
    if (!this.meetingInfo.note) {
      Swal.fire({
        icon: "warning",
        text: "กรุณากรอกหมายเหตุ",
        showConfirmButton: false,
        timer: 2500
      });
    }else{
      Swal.fire({
        html: `คุณต้องการข้ามการประชุม<br>โครงการ ${this.PJName}<br>หรือไม่`,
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
          this.meeting.byPass(this.meetingInfo).subscribe
          ({
            next: res => {
              Swal.fire({
                  icon: "success",
                  text: "ข้ามการประชุมเสร็จสิ้น",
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
