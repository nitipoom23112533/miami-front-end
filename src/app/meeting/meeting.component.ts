import { Component } from '@angular/core';
import { AppHeaderComponent } from '../shared/app-header/app-header.component';
import { ProjectNameComponent } from '../shared/project-name/project-name.component';
import { NgFor, NgIf } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MeetingService } from '../service/meeting.service';
import { Meeting } from '../shared/models/meeting.model';
import dayjs from 'dayjs';
import { FormsModule } from '@angular/forms';
import { forkJoin } from 'rxjs';
import { MemberOfProject } from '../shared/models/member.model';
import { EmployeeService } from '../service/employee.service';


@Component({
  selector: 'app-meeting',
  imports: [
    AppHeaderComponent,
    ProjectNameComponent,
    NgIf,
    RouterModule
    ,FormsModule

  ],
  templateUrl: './meeting.component.html',
  styleUrl: './meeting.component.css'
})
export class MeetingComponent {

  PJName = '';
  PjID = '';
  isLoading: boolean = false;
  meetingInfo : Meeting = {} as Meeting;
  memberData : MemberOfProject[] = [];
  PMName = '';
  Role = '';
  isEdit = false;
  isBypass = false;
  isCancel = false;

  constructor(
    private meetingService: MeetingService
    ,private employeeService: EmployeeService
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
          this.isBypass = this.meetingInfo.is_bypass;
          this.isCancel = this.meetingInfo.is_cancel;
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

}
