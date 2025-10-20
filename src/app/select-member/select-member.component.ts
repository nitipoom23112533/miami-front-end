import { Component } from '@angular/core';
import { AppHeaderComponent } from '../shared/app-header/app-header.component';
import { ProjectNameComponent } from '../shared/project-name/project-name.component';
import { NgFor,CommonModule  } from '@angular/common';
import { Employee } from '../shared/models/employee.model';
import { EmployeeService } from '../service/employee.service';
import { FormControl } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { ReactiveFormsModule } from '@angular/forms';
import {MemberOfProject} from '../shared/models/member.model';
import { ApiService } from '../service/api.service';
import { forkJoin } from 'rxjs';
import { RouterModule } from '@angular/router';
import { Router ,ActivatedRoute} from '@angular/router';
import Swal from 'sweetalert2';



@Component({
  selector: 'app-select-member',
  imports: [
    AppHeaderComponent,
    ProjectNameComponent,
    MatFormFieldModule,
    MatSelectModule,
    MatCheckboxModule,
    ReactiveFormsModule,
    CommonModule,
    NgFor,
    RouterModule

  ],
  templateUrl: './select-member.component.html',
  styleUrl: './select-member.component.css'
})
export class SelectMemberComponent {
  constructor(
    private employeeService: EmployeeService
    ,private apiService: ApiService
    ,private router: Router
    ,private route: ActivatedRoute
  ) { }
  positions: any[] = [
    'Project Director',
    'Project Manager',
    'SRE/RE',
    'FW Manager',
    'Recruiter',
    'QA/QC Manager',
    // 'Quality Controll Manager',
    'Data Entry Manager',
    'Data Analyst'
  ];
  employees: Employee[] = []
  memberOfProjectActive: MemberOfProject[] = []
  memberOfProject: MemberOfProject[] = []
  PD: Employee[] = []
  PM: Employee[] = []
  SRERE: Employee[] = []
  FW: Employee[] = []
  Recruiter: Employee[] = []
  // QA: Employee[] = []
  QAQC: Employee[] = []
  DE: Employee[] = []
  DA: Employee[] = []

  PjID = '';
  PjName = '';
  UID: string[] = [];
  PMfName = '';
  PMlName = '';
  Role = '';
  isRoute = ''
  isLoading = false;
  isShowNavBar = false;


  projectDirectorControlPD = new FormControl<string[]>([]);
  projectDirectorControlSRERE = new FormControl<string[]>([]);
  projectDirectorControlFW = new FormControl<string[]>([]);
  projectDirectorControlRecruiter = new FormControl<string[]>([]);
  projectDirectorControlQAQC = new FormControl<string[]>([]);
  // projectDirectorControlQC = new FormControl<string[]>([]);
  projectDirectorControlDE = new FormControl<string[]>([]);
  projectDirectorControlDA = new FormControl<string[]>([]);

  ngOnInit() {
  this.isLoading = true;
  const Pjid = this.apiService.getProjectID();
  const PjName = this.apiService.getProjectName();

  if (Pjid) {
    this.PjID = Pjid;
  }
  if (PjName) {
    this.PjName = PjName;
  }

  forkJoin({
    employees: this.employeeService.getAllEmployee(),
    memberOfProject: this.employeeService.getMemberOfPj(this.PjID)
  }).subscribe({
    next: ({ employees, memberOfProject }) => {
      this.employees = employees;

      // รีเซ็ต array ทุกกลุ่มตำแหน่ง
      this.PD = [];
      this.PM = [];
      this.SRERE = [];
      this.FW = [];
      this.Recruiter = [];
      // this.QA = [];
      this.QAQC = [];
      this.DE = [];
      this.DA = [];

      for (let emp of this.employees) {
        switch (emp.position) {
          case 'Project Director':
            this.PD.push(emp);
            break;
          case 'Project Manager':
            this.PM.push(emp);
            break;
          case 'Research Executive':
          case 'Senior Research Executive':
            this.SRERE.push(emp);
            break;
          case 'Fieldwork Manager':
            this.FW.push(emp);
            break;
          case 'Recruiter':
            this.Recruiter.push(emp);
            break;
          case 'QA Manager':
          case 'QC Manager':
            this.QAQC.push(emp);
            break;
          // case 'QA Manager':
          //   this.QA.push(emp);
          //   break;
          case 'Senior Data Entry': 
          case'Data Entry':
            this.DE.push(emp);
            break;
          case 'Data Analyst':
          case 'Data Analysis':
            this.DA.push(emp);
            break;
          default:
            break;
        }
      }
      
      for (let member of memberOfProject) {
        if (member.member_status === 'active') {
          this.memberOfProjectActive.push(member);
        }
      }
      this.memberOfProject = memberOfProject;
      const poMember = this.memberOfProject.find(member => member.position === 'PO');
      if (poMember) {
        this.PMfName = poMember.firstname;
        this.PMlName = poMember.lastname;
        this.Role = poMember.role;
      }

      if (this.memberOfProjectActive.length <= 1) {
        this.isRoute = `/dashboard/projects/${this.PjID}/summary`;
        this.isShowNavBar = false;
      } else {
        this.isRoute = `/dashboard/projects/${this.PjID}/summary/members`;
        this.isShowNavBar = true;
      }

      this.UID = this.memberOfProjectActive.map(member => member.uid);

      this.setControlValueFromPosition(this.PD, this.projectDirectorControlPD);
      this.setControlValueFromPosition(this.SRERE, this.projectDirectorControlSRERE);
      this.setControlValueFromPosition(this.FW, this.projectDirectorControlFW);
      this.setControlValueFromPosition(this.Recruiter, this.projectDirectorControlRecruiter);
      // this.setControlValueFromPosition(this.QA, this.projectDirectorControlQA);
      this.setControlValueFromPosition(this.QAQC, this.projectDirectorControlQAQC);
      this.setControlValueFromPosition(this.DE, this.projectDirectorControlDE);
      this.setControlValueFromPosition(this.DA, this.projectDirectorControlDA);

      setTimeout(() => {
        this.isLoading = false;
      }, 1000); // 2000 มิลลิวินาที = 2 วินาที
    }
  });
}

  isSelected(values: string[] | null, id: string): boolean {
    if (!values) return false;
    return values.includes(id);
  }
  submitSelected(){
    const allControls = [
    this.projectDirectorControlPD,
    this.projectDirectorControlSRERE,
    this.projectDirectorControlFW,
    this.projectDirectorControlRecruiter,
    this.projectDirectorControlQAQC,
    // this.projectDirectorControlQC,
    this.projectDirectorControlDE,
    this.projectDirectorControlDA
  ];

  const selectedIds = allControls
    .map(control => control.value || [])
    .flat(); // รวม array ย่อยเป็น array เดียว

    const pj_id = this.PjID;
    if (selectedIds) {
      this.isLoading = true;
      this.employeeService.addMember(pj_id,selectedIds).subscribe({
        next: res => {
          Swal.fire({
            icon: "success",
            text: "กำหนดทีมงานเสร็จสิ้น",
            showConfirmButton: false,
            timer: 1500
          });
          this.router.navigate([`/dashboard/projects/${this.PjID}/summary/members`]);
        },
      })
    }
  }
  setControlValueFromPosition(list: any[], control: FormControl) {
  const uids = list.filter(emp => this.UID.includes(emp.uid)).map(emp => emp.uid);
  control.setValue(uids);
}
}
