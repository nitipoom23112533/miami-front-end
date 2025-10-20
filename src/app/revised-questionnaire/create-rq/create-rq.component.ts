import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AppHeaderComponent } from '../../shared/app-header/app-header.component';
import { RouterModule } from '@angular/router';
import { firstValueFrom } from 'rxjs';
import Swal from 'sweetalert2';
import { Router } from '@angular/router';
import { UploadFileService } from '../../service/uploadfile.service';
import { MemberOfProject } from '../../shared/models/member.model';
import { EmployeeService } from '../../service/employee.service';
import { Questionnaire,Path,PathShow } from '../../shared/models/pilot-questionnaire.model';
import { ProjectNameComponent } from '../../shared/project-name/project-name.component';
import { RevisedQuestionnaireService } from '../../service/revised-questionnaire.service';
import { StageService } from '../../service/stage.service';



@Component({
  selector: 'app-create-rq',
  imports: [
    CommonModule,
    FormsModule,
    AppHeaderComponent,
    RouterModule,
    ProjectNameComponent
  ],
  templateUrl: './create-rq.component.html',
  styleUrl: './create-rq.component.css'
})
export class CreateRqComponent {
  PJName = '';
    PjID = '';
    isLoading: boolean = false;
    questionnaire : Questionnaire = {} as Questionnaire;
    memberData : MemberOfProject[] = []
    PMName = '';
    Role = '';
    filePath = '';
    is_stage = false;
    path : Path[] = [];
    pathShow : PathShow[] = [];
    detailOnChange : string = '';
  
    constructor(
      private employeeService: EmployeeService
      ,private fileUploadService: UploadFileService
      ,private router: Router
      ,private revisedQuestionnaireService: RevisedQuestionnaireService
      ,private stageService: StageService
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
      await firstValueFrom(this.stageService.getStage(this.PjID)).then( stage => {
        if (stage.stage_5_1) {
          this.is_stage = true;
        }
      })
      this.employeeService.getMemberOfPj(this.PjID).subscribe({
        next: res => {
          this.memberData = res;
          const poMember = this.memberData.find(member => member.position === 'PO');
          if (poMember) {
            this.PMName = poMember.firstname + ' ' + poMember.lastname; 
            this.Role = poMember.role;
          }
        }
      })
      await firstValueFrom(this.revisedQuestionnaireService.getRevisedQuestionnaireDetailOnChange(this.PjID)).then( pts =>{
        this.questionnaire.detail_on_change = pts.detail_on_change;
      }) 
      await firstValueFrom(this.revisedQuestionnaireService.getRevisedQuestionnaireInfo(this.PjID)).then( pts =>{
        for (let revised of pts) {
          if (revised.is_revised === true) {
            this.pathShow.push(revised);
          }
        }
        setTimeout(() => {
          this.isLoading = false;
        }, 1000); // 2000 มิลลิวินาที = 2 วินาที
      })
    }

  async sendRevisedQuestionnaire(){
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
      await firstValueFrom(this.revisedQuestionnaireService.sendRevisedDetail(this.questionnaire))
          Swal.fire({
            icon: "success",
            text: "เปลี่ยนแปลงแบบสอบถามเสร็จสิ้น",
            showConfirmButton: false,
            timer: 1500
      });
      this.router.navigate([`/dashboard/projects/${this.PjID}/summary/revised-questionnaire`]);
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
      await firstValueFrom(this.revisedQuestionnaireService.sendRevisedQuestionnaire(this.PjID, this.path));
    }
}
