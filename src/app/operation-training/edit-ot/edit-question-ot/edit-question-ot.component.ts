import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import dayjs from 'dayjs';
import { FormsModule } from '@angular/forms';
import { forkJoin } from 'rxjs';
import { MemberOfProject } from '../../../shared/models/member.model';
import { EmployeeService } from '../../../service/employee.service';
import { Training,Path,PathShow } from '../../../shared/models/operation-training.model';
import { OperationTrainingService } from '../../../service/operation-training.service';
import { firstValueFrom } from 'rxjs';
import Swal from 'sweetalert2';
import { Router } from '@angular/router';
import { QuestionnairSignOffService } from '../../../service/questionnaire-sign-off.service';
import { UploadFileService } from '../../../service/uploadfile.service';




@Component({
  selector: 'app-edit-question-ot',
  imports: [
    RouterModule,
    FormsModule
],
  templateUrl: './edit-question-ot.component.html',
  styleUrl: './edit-question-ot.component.css'
})
export class EditQuestionOtComponent {
  PJName = '';
      PjID = '';
      isLoading: boolean = false;
      training : Training = {} as Training;
      memberData : MemberOfProject[] = [];
      PMName = '';
      Role = '';
      pathShow : PathShow[] = [];
      filePath = '';
      path : Path[] = [];
      constructor(
        private employeeService: EmployeeService
        ,private operationTraining: OperationTrainingService
        ,private router: Router
        ,private fileUploadService: UploadFileService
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
          
         TrainingInfo: this.operationTraining.getTrainingInfo(this.PjID),
          memberData: this.employeeService.getMemberOfPj(this.PjID)
    
        }).subscribe({
          next: ({ TrainingInfo, memberData }) => {
            if (TrainingInfo) {
              this.training = TrainingInfo;
              this.pathShow = this.training.file_path;
              this.training.meeting_date = dayjs(this.training.meeting_date).format('YYYY-MM-DD');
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
  
    async sendEditQuesttionTraining(){
      this.training.project_id = this.PjID;
      if (!this.training.file) {
        Swal.fire({
          icon: "warning",
          text: "กรุณาเลือกไฟล์ที่จะ Training",
          showConfirmButton: false,
          timer: 2500
        });
      }else if (!this.training.detail_on_change){
        Swal.fire({
          icon: "warning",
          text: "กรุณาใส่รายละเอียดที่เปลี่ยนแปลง",
          showConfirmButton: false,
          timer: 2500
        });
      }else{
        this.isLoading = true;
        if (this.training.file) {
            await this.uploadFilesAndSend()
          }
        await firstValueFrom(this.operationTraining.sendEditDetailOnChangeOT(this.training));
        Swal.fire({
          icon: "success",
          text: "เปลี่ยนชุดที่จะ Training เสร็จสิ้น",
          showConfirmButton: false,
          timer: 1500
        });
        this.router.navigate([`/dashboard/projects/${this.PjID}/summary/operation-training`]);
      }
    }

    onFileSelected(event: any) {
      const files: FileList = event.target.files;
      // เคลียร์ค่าเก่าทุกครั้งที่เลือกไฟล์ใหม่
      this.training.file = [];
      for (let i = 0; i < files.length; i++) {
        this.training.file.push(files[i]);
      }
    }
    async uploadFilesAndSend() {
      this.filePath = `questionnaires/${this.PjID}`;
      var uploadedUrl = "";
      for (let file of this.training.file) {
        uploadedUrl = await firstValueFrom(this.fileUploadService.uploadFile(file, this.filePath));
        this.path.push({
          path: uploadedUrl,
          file_name: file.name
        });
      }
      await firstValueFrom(this.operationTraining.updatePathOperationTraining(this.PjID, this.path));
    }
              
}
