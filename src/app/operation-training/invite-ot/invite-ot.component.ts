import { Component } from '@angular/core';
import { AppHeaderComponent } from '../../shared/app-header/app-header.component';
import { ProjectNameComponent } from '../../shared/project-name/project-name.component';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import Swal from 'sweetalert2';
import { Router } from '@angular/router';
import { EmployeeService } from '../../service/employee.service';
import { MemberOfProject } from '../../shared/models/member.model';
import { OperationTrainingService } from '../../service/operation-training.service';
import { Training } from '../../shared/models/operation-training.model';
import { PathShow } from '../../shared/models/pilot-questionnaire.model';
import { firstValueFrom } from 'rxjs';



@Component({
  selector: 'app-invite-ot',
  imports: [
    AppHeaderComponent,
    ProjectNameComponent,
    RouterModule,
    FormsModule
],
  templateUrl: './invite-ot.component.html',
  styleUrl: './invite-ot.component.css'
})
export class InviteOtComponent {

    PJName = '';
    PjID = '';
    isLoading: boolean = false;
    PMName = '';
    Role = '';
    memberData: MemberOfProject[] = [];
    selectedFile: File = {} as File;
    pathShow : PathShow[] = [];
  
    training: Training = {} as Training;
    constructor(
      private router: Router,
      private employee: EmployeeService,
      private operationTraining: OperationTrainingService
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
      await firstValueFrom(this.operationTraining.getPilotQuestionnaireInfoIsSign(this.PjID)).then( pts =>{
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
  
    async sendInviteTraining(){
      const checkIsTraining = this.pathShow.some(pth => pth.is_training === true);
      this.training.project_id = this.PjID;
      if (!this.training.meeting_date || !this.training.meeting_time) {
          Swal.fire({
            icon: "warning",
            text: "กรุณากรอกวันที่และเวลา",
            showConfirmButton: false,
            timer: 2500
          });
        
      }else if (this.training.is_onsite && !this.training.is_room1 && !this.training.is_room2 && !this.training.is_room3 && !this.training.is_room4 && !this.training.is_other){
         Swal.fire({
            icon: "warning",
            text: "กรุณาเลือกสถานที่",
            showConfirmButton: false,
            timer: 2500
          });
      }else if(!this.training.is_onsite && !this.training.is_online){
        Swal.fire({
            icon: "warning",
            text: "กรุณาเลือรูปแบบการ training",
            showConfirmButton: false,
            timer: 2500
          });
      }else if(this.training.is_online && !this.training.ms_link){
          Swal.fire({
            icon: "warning",
            text: "กรุณาใส่ Link MS Teams",
            showConfirmButton: false,
            timer: 2500
          });
      }else if (!checkIsTraining){
        Swal.fire({
          icon: "warning",
          text: "กรุณาเลือกไฟล์ที่จะ Training",
          showConfirmButton: false,
          timer: 2500
        });
      }else{
        this.isLoading = true;
        if (this.pathShow) {
          this.training.file_path = this.pathShow;
        }
        await firstValueFrom(this.operationTraining.sendInviteOperationTraining(this.training))
        Swal.fire({
          icon: "success",
          text: "กำหนดการ training เสร็จสิ้น",
          showConfirmButton: false,
          timer: 1500
        });
        this.router.navigate([`/dashboard/projects/${this.PjID}/summary/operation-training`]);
      }
    }
  
    byPassTraining(){
      this.training.project_id = this.PjID;
      if (!this.training.note) {
        Swal.fire({
          icon: "warning",
          text: "กรุณากรอกหมายเหตุ",
          showConfirmButton: false,
          timer: 2500
        });
      }else{
        Swal.fire({
          html: `คุณต้องการข้ามการ training <br>โครงการ ${this.PJName}<br>หรือไม่`,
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
            this.operationTraining.byPassTraining(this.training).subscribe
            ({
              next: res => {
                Swal.fire({
                    icon: "success",
                    text: "ข้ามการ training เสร็จสิ้น",
                    showConfirmButton: false,
                    timer: 1500
                  });
                this.router.navigate([`/dashboard/projects/${this.PjID}/summary/operation-training`]);
              }
            })
          }
        });
      }
    }
  
   
}
