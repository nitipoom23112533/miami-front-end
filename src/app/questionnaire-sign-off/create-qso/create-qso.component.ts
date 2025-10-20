import { Component } from '@angular/core';
import { NgIf } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AppHeaderComponent } from '../../shared/app-header/app-header.component';
import { ProjectNameComponent } from '../../shared/project-name/project-name.component';
import Swal from 'sweetalert2';
import { Router } from '@angular/router';
import { EmployeeService } from '../../service/employee.service';
import { MemberOfProject } from '../../shared/models/member.model';
import { Questionnaire,PathShow,Path } from '../../shared/models/pilot-questionnaire.model';
import { PilotQuestionnaireService } from '../../service/pilot-questionnaire.service';
import { firstValueFrom } from 'rxjs';
import { QuestionnairSignOffService } from '../../service/questionnaire-sign-off.service';
import { UploadFileService } from '../../service/uploadfile.service';




@Component({
  selector: 'app-create-qso',
  imports: [
    AppHeaderComponent,
    NgIf,
    RouterModule,
    FormsModule,
    ProjectNameComponent
  ],
  templateUrl: './create-qso.component.html',
  styleUrl: './create-qso.component.css'
})
export class CreateQsoComponent {
  PJName = '';
  PjID = '';
  isLoading: boolean = false;
  PMName = '';
  Role = '';
  memberData: MemberOfProject[] = [];
  selectedFile: File = {} as File;
  downloadURLs: string[] = [];
  questionnaire: Questionnaire = {} as Questionnaire;
  filePath = '';
  path : Path[] = [];
  pathShow : PathShow[] = [];


  constructor(
    private router: Router,
    private employee: EmployeeService,
    private pilotQuestionnaire: PilotQuestionnaireService,
    private questionnaireSignOff: QuestionnairSignOffService,
    private fileUploadService: UploadFileService,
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
    await firstValueFrom(this.questionnaireSignOff.getQuestionnairSignOffInfo(this.PjID)).then( pts =>{
      this.pathShow = pts;
      
    })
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

  async sendQuestionnaireSignOff(){

    const checkIsSign = (this.pathShow) ? this.pathShow.some(pth => pth.is_sign === true) : false;
    if (!checkIsSign && this.pathShow) {
      Swal.fire({
        icon: "warning",
        text: "กรุณาเลือกไฟล์ sign off",
        showConfirmButton: false,
        timer: 2500
      });
    }else if (!this.path){
      Swal.fire({
        icon: "warning",
        text: "กรุณาเลือกไฟล์ sign off",
        showConfirmButton: false,
        timer: 2500
      });
    }else{
      this.isLoading = true;
      if (this.pathShow) {
        await firstValueFrom(this.questionnaireSignOff.sendQuestionnairSignOff(this.PjID, this.pathShow));
      }else{
        await this.uploadFilesAndSend()
      }
       Swal.fire({
          icon: "success",
          text: "กำหนด Questionnair Sign Off เสร็จสิ้น",
          showConfirmButton: false,
          timer: 1500
        });
      this.router.navigate([`/dashboard/projects/${this.PjID}/summary/questionnaire-sign-off`]);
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
      this.filePath = `questionnaires/${this.PjID}`;
      var uploadedUrl = "";
      for (let file of this.questionnaire.file) {
        uploadedUrl = await firstValueFrom(this.fileUploadService.uploadFile(file, this.filePath));
        this.path.push({
          path: uploadedUrl,
          file_name: file.name
        });
      }
      await firstValueFrom(this.questionnaireSignOff.sendQuestionnairSignOffFileNull(this.PjID, this.path));
    }
}
