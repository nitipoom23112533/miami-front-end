import { Component } from '@angular/core';
import { NgFor, NgIf } from '@angular/common';
import { RouterModule } from '@angular/router';
import dayjs from 'dayjs';
import { FormsModule } from '@angular/forms';
import { forkJoin } from 'rxjs';
import { MemberOfProject } from '../../../shared/models/member.model';
import { EmployeeService } from '../../../service/employee.service';
import { PilotQuestionnaireService } from '../../../service/pilot-questionnaire.service';
import { Questionnaire,Path,PathShow } from '../../../shared/models/pilot-questionnaire.model';
import { UploadFileService } from '../../../service/uploadfile.service';
import { firstValueFrom } from 'rxjs';
import Swal from 'sweetalert2';
import { Router } from '@angular/router';
import { QaqcTraningServiceService } from '../../../service/qaqc-traning.service.service';
import { DeTrainingService } from '../../../service/de-training.service';

@Component({
  selector: 'app-edit-de-question',
  imports: [
    NgIf,
    FormsModule,
    RouterModule,
  ],
  templateUrl: './edit-de-question.component.html',
  styleUrl: './edit-de-question.component.css'
})
export class EditDeQuestionComponent {
  PJName = '';
    PjID = '';
    isLoading: boolean = false;
    questionnaire : Questionnaire = {} as Questionnaire;
    memberData : MemberOfProject[] = []
    PMName = '';
    deName : string[] = [];
    Role = '';
    filePath = '';
    path : Path[] = [];
    pathShow : PathShow[] = [];
    constructor(
      private employeeService: EmployeeService
      ,private pilotQuestionnaire: PilotQuestionnaireService
      ,private fileUploadService: UploadFileService
      ,private router: Router
      ,private qaqcTraningService: QaqcTraningServiceService
      ,private deTrainingService: DeTrainingService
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
       PilotInfo: this.deTrainingService.getDeTrainingInfo(this.PjID),
        memberData: this.employeeService.getMemberOfPj(this.PjID)
      }).subscribe({
        next: ({ PilotInfo, memberData }) => {
          if (PilotInfo) {
            this.questionnaire = PilotInfo;
            this.pathShow = PilotInfo.file_path;
            this.questionnaire.meeting_date = dayjs(this.questionnaire.meeting_date).format('YYYY-MM-DD');
          }
          this.memberData = memberData;
  
          const poMember = this.memberData.find(member => member.position === 'PO');
          if (poMember) {
            this.PMName = poMember.firstname + ' ' + poMember.lastname; 
            this.Role = poMember.role;
          }

          for (let member of this.memberData) {
              if (member.role === 'Senior Data Entry' || member.role === 'Data Entry') {
                this.deName.push(member.firstname + ' ' + member.lastname);
              }
            }
            if (this.deName.length > 0) {
                this.Role = "Data Entry Supervisor";
            }
          
          setTimeout(() => {
            this.isLoading = false;
          }, 1000); // 2000 มิลลิวินาที = 2 วินาที
        }
      })
    }

  async sendEditQuestionnaireDe(){
    this.questionnaire.project_id = this.PjID;
    if (!this.questionnaire.file) {
      Swal.fire({
        icon: "warning",
        text: "กรุณาใส่แบบสอบถาม",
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
      if (this.questionnaire.file) {
        await this.uploadFilesAndSend()
      }
      await firstValueFrom(this.deTrainingService.sendEditDeQuestionnaire(this.questionnaire))
          Swal.fire({
            icon: "success",
            text: "เปลี่ยนแปลงชุด Data Entry Training เสร็จสิ้น",
            showConfirmButton: false,
            timer: 1500
      });
      this.router.navigate([`/dashboard/projects/${this.PjID}/summary/de-training`]);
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
      this.filePath = `questionnaires/${this.PjID}/de`;
      var uploadedUrl = "";
      for (let file of this.questionnaire.file) {
        uploadedUrl = await firstValueFrom(this.fileUploadService.uploadFile(file, this.filePath));
        this.path.push({
          path: uploadedUrl,
          file_name: file.name
        });
      }
      await firstValueFrom(this.deTrainingService.updatePathDeTraining(this.PjID, this.path));
    }

}
