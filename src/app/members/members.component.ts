import { Component } from '@angular/core';
import { AppHeaderComponent } from '../shared/app-header/app-header.component';
import { ProjectNameComponent } from '../shared/project-name/project-name.component';
import { Router,ActivatedRoute } from '@angular/router';
import { ApiService } from '../service/api.service';
import { EmployeeService } from '../service/employee.service';
import {MemberOfProject} from '../shared/models/member.model';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import Swal from 'sweetalert2';


@Component({
  selector: 'app-members',
  imports: [
    AppHeaderComponent,
    ProjectNameComponent,
    CommonModule,
    RouterModule,
  ],
  templateUrl: './members.component.html',
  styleUrl: './members.component.css'
})
export class MembersComponent {
  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private apiService: ApiService,
    private employeeService: EmployeeService
  ) { }
  PjID: string = '';
  PJName: any;
  isLoading = false;
  memberOfProject: MemberOfProject[] = []
  groupedMembers: { [key: string]: any[] } = {};  // object เก็บกลุ่มสมาชิกตามตำแหน่ง
  numbers = Array.from({ length: 5 }, (_, i) => i); // [0, 1, 2, 3, 4, 5]
  positions: any[] = [
    'Project Director',
    'Project Manager',
    'SRE/RE',
    'FW Manager',
    'Recruiter',
    // 'Quality Assurance Manager',
    // 'Quality Controll Manager',
    // 'Data Entry Manager',
    'QA/QC Supervisor',
    'Data Entry Supervisor',
    'Data Analyst'
  ];

  positionForMaps: any[] = [
    'Fieldwork Manager',
    'Recruiter',
    'Project Manager',
    'Project Director',
    'Senior Data Entry',
    'Data Entry',
    'Data Analyst',
    'Data Analysis',
    'QA Manager',
    'QC Manager',
    'Research Executive',
    'Senior Research Executive'
  ]

  positionMap: { [key: string]: string } = {
    'Project Director': 'Project Director',
    'Project Manager': 'Project Manager',
    'SRE/RE': 'SRE/RE',
    'Fieldwork Manager': 'FW Manager',
    'Recruiter': 'Recruiter',
    // 'QA Manager': 'Quality Assurance Manager',
    // 'QC Manager': 'Quality Controll Manager',
    'QA/QC Supervisor': 'QA/QC Supervisor',
    'Data Entry Supervisor': 'Data Entry Supervisor',
    // 'Data Entry Manager': 'Data Entry Manager',
    'Data Analyst': 'Data Analyst'
};

compareFn = (a: any, b: any): number => {
  return this.positions.indexOf(this.positionMap[a.key]) - this.positions.indexOf(this.positionMap[b.key]);
};
  ngOnInit(){
    this.route.paramMap.subscribe(params => {
      const projectId = params.get('id');
      if (projectId) {
        this.PjID = projectId;
        this.PJName = this.apiService.getProjectName();
        this.LoadMember(); // โหลดข้อมูลทุกครั้งที่ param เปลี่ยน
      }
    });
  }
  ConfirmMember(){
    this.isLoading = true;
    this.employeeService.ConfirmMember(this.PjID,this.PJName).subscribe({
      next: res => {
        Swal.fire({
          icon: "success",
          text: "ระบบได้ทำการส่งอีเมล์เพื่อแจ้งทีมงานเรียบร้อยแล้ว",
          showConfirmButton: false,
          timer: 1500
        });
        setTimeout(() => {
          this.isLoading = false;
        }, 1000);
      }
    })
    
  }
  ChangeMember(){
    this.router.navigate([`/dashboard/projects/${this.PjID}/summary/members/select-member`])
  }
  getMaxMembersCount(): number {
    return Math.max(...Object.values(this.groupedMembers).map(m => m.length));
  }

  LoadMember(){
    this.isLoading = true;

    this.employeeService.getMemberOfPj(this.PjID).subscribe({
      next: emp => {
        for (let member of emp) {
          if (member.member_status === 'active') {
            this.memberOfProject.push(member);
          }
        }
        this.groupedMembers = {};

        this.positionForMaps.forEach(pos => {
          this.groupedMembers[pos] = [];
        });

        this.memberOfProject.forEach(mop => { 
          const position = mop.role;
          if (this.positionForMaps.includes(position)) {
            const fullname  = mop.firstname + ' ' + mop.lastname;
            this.groupedMembers[position].push(fullname);
          }
        });

        // รวมกลุ่มตำแหน่งที่ต้องการ
        const mergedGroupedMembers = {
          ...this.groupedMembers,
          "SRE/RE": [
            ...(this.groupedMembers["Research Executive"] || []),
            ...(this.groupedMembers["Senior Research Executive"] || [])
          ],
          "QA/QC Supervisor": [
            ...(this.groupedMembers["QA Manager"] || []),
            ...(this.groupedMembers["QC Manager"] || [])
          ],
          "Data Entry Supervisor": [
            ...(this.groupedMembers["Senior Data Entry"] || []),
            ...(this.groupedMembers["Data Entry"] || [])
          ],
          "Data Analyst": [
            ...(this.groupedMembers["Data Analyst"] || []),
            ...(this.groupedMembers["Data Analysis"] || [])

          ]
        };
        this.groupedMembers = mergedGroupedMembers;
        
        delete this.groupedMembers["Research Executive"];
        delete this.groupedMembers["Senior Research Executive"];
        delete this.groupedMembers["QA Manager"];
        delete this.groupedMembers["QC Manager"];
        delete this.groupedMembers["Senior Data Entry"];
        delete this.groupedMembers["Data Entry"];
        delete this.groupedMembers["Data Analysis"];

        const maxLength = this.getMaxMembersCount();
        if (maxLength > 5) {
          this.numbers = Array.from({ length: maxLength }, (_, i) => i);
        }

        setTimeout(() => {
          this.isLoading = false;
        }, 1000);
      }
    });
  }
}
