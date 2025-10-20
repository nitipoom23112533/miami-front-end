import { Component } from '@angular/core';
import { Meeting } from '../../shared/models/meeting.model';
import { MemberOfProject } from '../../shared/models/member.model';
import { MeetingService } from '../../service/meeting.service';
import { EmployeeService } from '../../service/employee.service';
import { forkJoin } from 'rxjs';
import dayjs from 'dayjs';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ProjectNameComponent } from '../../shared/project-name/project-name.component';
import { NgFor, NgIf } from '@angular/common';
import { AppHeaderComponent } from '../../shared/app-header/app-header.component';
import Swal from 'sweetalert2';
import { Router } from '@angular/router';


@Component({
  selector: 'app-edit-invite-meeting',
  imports: [
    RouterModule
    ,FormsModule
    ,ProjectNameComponent
    ,NgIf
    ,AppHeaderComponent

  ],
  templateUrl: './edit-invite-meeting.component.html',
  styleUrl: './edit-invite-meeting.component.css'
})
export class EditInviteMeetingComponent {

  PJName = '';
  PjID = '';
  isLoading: boolean = false;
  meetingInfo : Meeting = {} as Meeting;
  memberData : MemberOfProject[] = [];
  PMName = '';
  Role = '';
  isEdit = false;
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

    sendEditInviteMeeting(){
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
              this.meetingService.sendEditInvite(this.meetingInfo).subscribe({
                next: re =>{
                  Swal.fire({
                    icon: "success",
                    text: "เปลี่ยนแปลงการประชุมเสร็จสิ้น",
                    showConfirmButton: false,
                    timer: 1500
                  });
              
                  this.router.navigate([`/dashboard/projects/${this.PjID}/summary/meeting`]);
                }
              })
          }
      
      
    }


}
