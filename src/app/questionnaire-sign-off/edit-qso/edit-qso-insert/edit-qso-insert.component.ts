import { Component } from '@angular/core';
import { NgIf } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import Swal from 'sweetalert2';
import { Router } from '@angular/router';
import { EmployeeService } from '../../../service/employee.service';
import { MemberOfProject } from '../../../shared/models/member.model';
import { Questionnaire,PathShow,Path } from '../../../shared/models/pilot-questionnaire.model';
import { firstValueFrom } from 'rxjs';
import { QuestionnairSignOffService } from '../../../service/questionnaire-sign-off.service';
import { UploadFileService } from '../../../service/uploadfile.service';



@Component({
  selector: 'app-edit-qso-insert',
  imports: [
    NgIf,
    RouterModule,
    FormsModule,
  ],
  templateUrl: './edit-qso-insert.component.html',
  styleUrl: './edit-qso-insert.component.css'
})
export class EditQsoInsertComponent {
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
    await firstValueFrom(this.questionnaireSignOff.getSignOffDetailOnChange(this.PjID)).then( pts =>{
        this.questionnaire.detail_on_change = pts.detail_on_change;
    })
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

    if (!this.questionnaire.file){
      Swal.fire({
        icon: "warning",
        text: "กรุณาเลือกไฟล์ sign off",
        showConfirmButton: false,
        timer: 2500
      });
    }else if (this.questionnaire.file && !this.questionnaire.detail_on_change){
      Swal.fire({
        icon: "warning",
        text: "กรุณาใส่รายละเอียดที่เปลี่ยนแปลง",
        showConfirmButton: false,
        timer: 2500
      });
    }else{
      this.isLoading = true;
      await this.uploadFilesAndSend()
      await firstValueFrom(this.questionnaireSignOff.sendEditDetailOnChangeQuestionnairSignOff(this.PjID, this.questionnaire.detail_on_change));
      Swal.fire({
        icon: "success",
        text: "แก้ไข Questionnair Sign Off เสร็จสิ้น",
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
      await firstValueFrom(this.questionnaireSignOff.sendEditQuestionnairSignOffFileNull(this.PjID, this.path));
    }

}
