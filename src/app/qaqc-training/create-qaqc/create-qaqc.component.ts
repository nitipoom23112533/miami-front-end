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
import { Questionnaire,Path } from '../../shared/models/pilot-questionnaire.model';
import { UploadFileService } from '../../service/uploadfile.service';
import { QaqcTraningServiceService } from '../../service/qaqc-traning.service.service';
import { firstValueFrom } from 'rxjs';

@Component({
  selector: 'app-create-qaqc',
  imports: [
    AppHeaderComponent,
    ProjectNameComponent,
    NgIf,
    RouterModule,
    FormsModule,
  ],
  templateUrl: './create-qaqc.component.html',
  styleUrl: './create-qaqc.component.css'
})
export class CreateQaqcComponent {
  PJName = '';
  PjID = '';
  isLoading: boolean = false;
  PMName = '';
  qaqcName: string[] = [];
  Role = '';
  memberData: MemberOfProject[] = [];
  selectedFile: File = {} as File;
  downloadURLs: string[] = [];
  questionnaire: Questionnaire = {} as Questionnaire;
  filePath = '';
  path : Path[] = [];


  constructor(
    private router: Router,
    private employee: EmployeeService,
    private fileUploadService: UploadFileService,
    private qaqcTraningService: QaqcTraningServiceService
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
        for (let member of this.memberData) {
          if (member.role === 'QC Manager' || member.role === 'QA Manager') {
            this.qaqcName.push(member.firstname + ' ' + member.lastname);
          }
        }
        if (this.qaqcName.length > 0) {
            this.Role = "QA/QC Supervisor";
        }
      }
    })

    
    setTimeout(() => {
          this.isLoading = false;
    }, 1000); // 2000 มิลลิวินาที = 2 วินาที
  }

  async sendInviteQaqctraining(){
    this.questionnaire.project_id = this.PjID;
    if (!this.questionnaire.meeting_date || !this.questionnaire.meeting_time) {
        Swal.fire({
          icon: "warning",
          text: "กรุณากรอกวันที่และเวลา",
          showConfirmButton: false,
          timer: 2500
        });
      
    }else if (this.questionnaire.is_onsite && !this.questionnaire.is_room1 && !this.questionnaire.is_room2 && !this.questionnaire.is_room3 && !this.questionnaire.is_room4 && !this.questionnaire.is_other){
       Swal.fire({
          icon: "warning",
          text: "กรุณาเลือกสถานที่",
          showConfirmButton: false,
          timer: 2500
        });
    }else if(!this.questionnaire.is_onsite && !this.questionnaire.is_online){
      Swal.fire({
          icon: "warning",
          text: "กรุณาเลือรูปแบบการประชุม Training",
          showConfirmButton: false,
          timer: 2500
        });
    }else if(this.questionnaire.is_online && !this.questionnaire.ms_link){
        Swal.fire({
                  icon: "warning",
                  text: "กรุณาใส่ Link MS Teams",
                  showConfirmButton: false,
                  timer: 2500
                });
    }else if (!this.questionnaire.file){
       Swal.fire({
                  icon: "warning",
                  text: "กรุณาใส่แบบสอบถาม",
                  showConfirmButton: false,
                  timer: 2500
                });
    }else{
      this.isLoading = true;
        if (this.questionnaire.file) {
          await this.uploadFilesAndSend()
        }
        await firstValueFrom(this.qaqcTraningService.sendInviteQaqcTraining(this.questionnaire));
        Swal.fire({
          icon: "success",
          text: "กำหนดการประชุม QA/QC Training เสร็จสิ้น",
          showConfirmButton: false,
          timer: 1500
        });
        this.router.navigate([`/dashboard/projects/${this.PjID}/summary/qaqc-training`]);
    }
  }

  byPassQaqcTraining(){
    this.isLoading = true;
    this.questionnaire.project_id = this.PjID;
    this.questionnaire.file = [];
    if (!this.questionnaire.note) {
      Swal.fire({
        icon: "warning",
        text: "กรุณากรอกหมายเหตุ",
        showConfirmButton: false,
        timer: 2500
      });
    }else{
      Swal.fire({
        html: `คุณต้องการข้ามการประชุม QA/QC Training <br>โครงการ ${this.PJName}<br>หรือไม่`,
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
          this.qaqcTraningService.byPassQaqcTraining(this.questionnaire).subscribe
          ({
            next: res => {
              Swal.fire({
                  icon: "success",
                  text: "ข้ามการประชุม QA/QC Training เสร็จสิ้น",
                  showConfirmButton: false,
                  timer: 1500
                });
              this.router.navigate([`/dashboard/projects/${this.PjID}/summary/qaqc-training`]);
            }
          })
        }
      });
    }
  }

  onFileSelected(event: any) {
    const files: FileList = event.target.files;
    // เคลียร์ค่าเก่าทุกครั้งที่เลือกไฟล์ใหม่
    this.questionnaire.file = [];
    for (let i = 0; i < files.length; i++) {
      this.questionnaire.file.push(files[i]);
    }
  }

  async uploadFilesAndSend() {
    this.filePath = `questionnaires/${this.PjID}/qaqc`;
    var uploadedUrl = "";
    for (let file of this.questionnaire.file) {
      uploadedUrl = await firstValueFrom(this.fileUploadService.uploadFile(file, this.filePath));
      this.path.push({
        path: uploadedUrl,
        file_name: file.name
      });
    }
    await firstValueFrom(this.qaqcTraningService.pathQaqcTraining(this.PjID, this.path));
  }

}
