import { Component } from '@angular/core';
import { AppHeaderComponent } from '../shared/app-header/app-header.component';
import { ApiService } from '../service/api.service';
import { RouterModule } from '@angular/router';
import { ProjectData } from '../shared/models/project.model';
import { Router } from '@angular/router';
import { EmployeeService } from '../service/employee.service';
import { CommonModule  } from '@angular/common';
import { StageService } from '../service/stage.service';
import { Stage } from '../shared/models/stage.model';
import { ColorStage } from '../shared/models/stage.model';
import { firstValueFrom } from 'rxjs';
import { DataCollectionService } from '../service/data-collection.service';
import { QaqcCollectionService } from '../service/qaqc-collection.service';
import { QaqcCollection } from '../shared/models/qaqc-collection.model';
import { DataCollection,SsAndFsResponses } from '../shared/models/data-collection.model';
import { DeCollectionService } from '../service/de-collection.service';
import { DaCollectionService } from '../service/da-collection.service';
import { environment } from '../../environments/environment';



@Component({
  selector: 'app-summary-miami',
  imports: [
    AppHeaderComponent,
    RouterModule,
    CommonModule
  ],
  templateUrl: './summary-miami.component.html',
  styleUrl: './summary-miami.component.css'
})
export class SummaryMiamiComponent {
  pjName: string = '';
  pjID: string = '';
  isLoading = false;
  hoverShow = false;
  popupTop = 0;
  popupLeft = 0;

  dataCollection : DataCollection = {} as DataCollection;
  ssResponses : SsAndFsResponses[] = [];
  ssResponsesCount : number = 0;
  fsResponses : SsAndFsResponses[] = [];
  fsResponsesCount : number = 0;
  
  qaqcCollectionInfo : DataCollection = {} as DataCollection;
  qaqcCollection: QaqcCollection = { qc_collection: [], qa_collection: [] };
  qcCount: number = 0;
  qaCount: number = 0;

  deCollectionInfo : DataCollection = {} as DataCollection;
  deCollection: SsAndFsResponses[] =[];
  deCount: number = 0;

  daCollectionInfo : DataCollection = {} as DataCollection;
  daCollection: SsAndFsResponses[] =[];
  daCount: number = 0;

  textShow = '';

  countMember = 0;
  nodeColor = ''
  nodeColorMeeting = ''
  stage : Stage = {} as Stage;
  colorStage : ColorStage = {} as ColorStage;
  projects: ProjectData[] = [];
  constructor(
    private apiService: ApiService,
    private router: Router,
    private employeeService: EmployeeService,
    private stageService: StageService,
    private dataCollectionService: DataCollectionService,
    private qaqcCollectionService: QaqcCollectionService,
    private deCollectionService: DeCollectionService,
    private daCollectionService: DaCollectionService
  ) {}
  ngOnInit(){
    this.isLoading = true;
    const pjName = this.apiService.getProjectName();
    const pjID = this.apiService.getProjectID();
    if (pjName && pjID) {
      this.pjName = pjName;
      this.pjID = pjID;
    }else{
      this.pjName = '';
      this.pjID = '';
    }
     this.stageService.getStage(this.pjID).subscribe({
      next: stage => {
        this.stage = stage;
        this.colorStage = this.mapStageToColor(stage);
      }
    });

    this.employeeService.getMemberOfPj(this.pjID).subscribe( { 
      next: emp => {
        this.countMember = emp.length;
      }
    })

    this.getDataCollection(this.pjID);
    this.getQaqcColleciton(this.pjID);
    this.getDeColleciton(this.pjID);
    this.getDaColleciton(this.pjID);

    setTimeout(() => {
      this.isLoading = false;
    }, 1000); // 2000 มิลลิวินาที = 2 วินาที

   
  }
  gotoStage(clickStage :string) {
    const pjID = this.apiService.getProjectID();
    if (pjID) {
      this.pjID = pjID;
    }else{
      this.pjID = '';
    }
    if (clickStage == 'select-member') {
      const count = this.countMember;
      if (count <= 1) {

        this.router.navigate([`/dashboard/projects/${this.pjID}/summary/members/select-member`]);
      }else{

        this.router.navigate([`/dashboard/projects/${this.pjID}/summary/members`]);
      }
    } else if (clickStage == 'meeting'){
      if (this.stage.stage_2) {

        this.router.navigate([`/dashboard/projects/${this.pjID}/summary/meeting`]);
          
      }else{

        this.router.navigate([`/dashboard/projects/${this.pjID}/summary/meeting/invite`]);
      }
    } else if (clickStage == 'Pilot-Questionnaire'){
      if (this.stage.stage_3) {
        
        this.router.navigate([`/dashboard/projects/${this.pjID}/summary/pilot-questionnaire`]);
        
      }else{
        this.router.navigate([`/dashboard/projects/${this.pjID}/summary/pilot-questionnaire/inform`]);

      }
    } else if (clickStage == 'Questionnaire-Sign-Off'){
      if (this.stage.stage_4) {
        this.router.navigate([`/dashboard/projects/${this.pjID}/summary/questionnaire-sign-off`]);

      }else{
        this.router.navigate([`/dashboard/projects/${this.pjID}/summary/questionnaire-sign-off/create`])

      }
    }else if (clickStage == 'Operation-Training-Questionnaire'){
      if (this.stage.stage_5) {
        this.router.navigate([`/dashboard/projects/${this.pjID}/summary/operation-training`]);

      }else{
        this.router.navigate([`/dashboard/projects/${this.pjID}/summary/operation-training/invite`])

      }
    }else if (clickStage == 'Revised-Questionnaire'){
      if (this.stage.stage_5_1) {
        this.router.navigate([`/dashboard/projects/${this.pjID}/summary/revised-questionnaire`]);

      }else{
        this.router.navigate([`/dashboard/projects/${this.pjID}/summary/revised-questionnaire/create`])

      }
    }else if (clickStage == 'Data-Collection-Start'){
        this.router.navigate([`/dashboard/projects/${this.pjID}/summary/data-collection-start`]);

    }else if (clickStage == 'Data-Collection-Completed'){
        this.router.navigate([`/dashboard/projects/${this.pjID}/summary/data-collection-completed`]);

    }else if (clickStage == 'QA-QC-Training'){
      if (this.stage.stage_8) {
        this.router.navigate([`/dashboard/projects/${this.pjID}/summary/qaqc-training`]);

      }else{
        this.router.navigate([`/dashboard/projects/${this.pjID}/summary/qaqc-training/create`])

      }
    }else if (clickStage == 'QA-QC-Start'){
        this.router.navigate([`/dashboard/projects/${this.pjID}/summary/qaqc-start`]);

    }else if (clickStage == 'QA-QC-Completed'){
        this.router.navigate([`/dashboard/projects/${this.pjID}/summary/qaqc-completed`]);

    }else if (clickStage == 'Data-Entry-Training'){
      if (this.stage.stage_11) {
        this.router.navigate([`/dashboard/projects/${this.pjID}/summary/de-training`]);

      }else{
        this.router.navigate([`/dashboard/projects/${this.pjID}/summary/de-training/create`])
        
      }
    }else if (clickStage == 'Data-Entry-Start'){
        this.router.navigate([`/dashboard/projects/${this.pjID}/summary/de-start`]);

    }else if (clickStage == 'Data-Entry-Completed'){
        this.router.navigate([`/dashboard/projects/${this.pjID}/summary/de-completed`]);

    }else if (clickStage == 'Data-Analysis-Start'){
        this.router.navigate([`/dashboard/projects/${this.pjID}/summary/da-start`]);

    }else if (clickStage == 'Data-Analysis-Completed'){
        this.router.navigate([`/dashboard/projects/${this.pjID}/summary/da-completed`]);

    }else if (clickStage == 'Report-Submission'){
        this.router.navigate([`/dashboard/projects/${this.pjID}/summary/report-submission`]);

    }else if (clickStage == 'Project-Close'){
        this.router.navigate([`/dashboard/projects/${this.pjID}/summary/project-close`]);

    }else if (clickStage == 'Project-Review'){
      if (this.stage.stage_18) {
        this.router.navigate([`/dashboard/projects/${this.pjID}/summary/project-review`]);

      }else{
        this.router.navigate([`/dashboard/projects/${this.pjID}/summary/project-review/create`])
        
      }
    }

  }
  mapStageToColor(stage: Stage): ColorStage {
    const colorStage = new ColorStage();
    const base = '#c3dae4';
    const step2 = '#e3dbe3ff';
    const step3 = '#d9e8dbff';
    const step4 = '#ecd4ccff';
    const step5 = '#f8cf95ff';


    Object.keys(stage).forEach((key) => {
      if (key.startsWith('stage_') && key in colorStage) {
        if ((stage as any)[key]) {
          const n = parseInt(key.slice(6), 10); // ตัด 'stage_'
          let color = base;
          if (!Number.isNaN(n)) {
            if (n == 18) color = step5;
            else if (n >= 16 && n < 18) color = base;
            else if (n >= 14 && n < 16 ) color = step4;
            else if (n >= 8 && n < 14 ) color = step3;
            else if (n > 5) color = step2;
          }
          (colorStage as any)[key] = color;
        } else {
          (colorStage as any)[key] = '';
        }
      }
    });

    return colorStage;
  }

  preColorStage(stage: boolean, nameStage: string) {
    
    if (stage) return;

    const base = '#c3dae4';
    const step2 = '#e3dbe3ff';
    const step3 = '#d9e8dbff';
    const step4 = '#ecd4ccff';
    const step5 = '#f8cf95ff';

    const stagebase = ['1','2','3','4','5','5_1','16','17'];
    const stagestep2 = ['6','7'];
    const stagestep3 = ['8','9','10','11','12','13'];
    const stagestep4 = ['14','15'];
    const stagestep5 = ['18'];

    if (stagebase.includes(nameStage)) {

      (this.colorStage as any)[`stage_${nameStage}`] = base;
    } else if (stagestep2.includes(nameStage)) {
      (this.colorStage as any)[`stage_${nameStage}`] = step2;
    } else if (stagestep3.includes(nameStage)) {
      (this.colorStage as any)[`stage_${nameStage}`] = step3;
    } else if (stagestep4.includes(nameStage)) {
      (this.colorStage as any)[`stage_${nameStage}`] = step4;
    } else if (stagestep5.includes(nameStage)) {
      (this.colorStage as any)[`stage_${nameStage}`] = step5;
    }
  }
  hidepreColorStage(stage: boolean, nameStage: string){
    if (stage) return;
    const defaultColor = '#e2e1e1';
    (this.colorStage as any)[`stage_${nameStage}`] = defaultColor;

  }

  showPopup(event: MouseEvent,collectionType: string,stage: boolean) {

    switch (collectionType) {
      case 'dc':
        this.textShow = `Quota : ${this.dataCollection.quota} | monitor : ${this.fsResponsesCount - this.ssResponsesCount} | completed : ${this.fsResponsesCount}`
        break;
      case 'qaqc':
        this.textShow = `Quota : ${this.qaqcCollectionInfo.quota} | QA : ${this.qaCount} | QC : ${this.qcCount}`
        break;
      case 'de':
        this.textShow = `Quota : ${this.deCollectionInfo.quota} | DE : ${this.deCount}`
        break;
      case 'da':
        this.textShow = `Quota : ${this.daCollectionInfo.quota} | DA : ${this.daCount}`
        break;
      default:
        break;
    }

    const target = event.target as HTMLElement;
    const rect = target.getBoundingClientRect();
    this.popupTop = rect.top + window.scrollY;   // ตำแหน่ง Y ของ node
    this.popupLeft = rect.right + window.scrollX + 10; // ต่อท้าย node (+10px กันชน)
    this.hoverShow = (stage == true) ? true : false;
  }
  hidePopup() {
    this.hoverShow = false;
  }

  async getDataCollection(PjID: string){
    await firstValueFrom(this.dataCollectionService.getdataCollectionInfo(PjID)).then( res => {
      if (res) {
        this.dataCollection = res;
      }
    })
    await firstValueFrom(this.dataCollectionService.getSsResponses(PjID)).then( res => {
      if (res) {
        this.ssResponses = res;
        this.ssResponsesCount = this.ssResponses.length;
      }
    })
    await firstValueFrom(this.dataCollectionService.getFsResponses(PjID)).then( res => {
      if (res) {
        this.fsResponses = res;
        this.fsResponsesCount = this.fsResponses.length;
      }
    })
  
  }

  async getQaqcColleciton(PjID: string){
    await firstValueFrom(this.qaqcCollectionService.getQaqcCollectionInfo(PjID)).then( res => {
      if (res) {
        this.qaqcCollectionInfo = res;
      }
    })

    await firstValueFrom(this.qaqcCollectionService.getFsResponsesQaqc(PjID)).then( res => {
        if (res) {
          this.qaqcCollection = res;
          this.qcCount = (this.qaqcCollection.qc_collection != null) ? this.qaqcCollection.qc_collection.length : 0;
          this.qaCount = (this.qaqcCollection.qa_collection != null) ? this.qaqcCollection.qa_collection.length : 0;
                  
        }
      });

  }

  async getDeColleciton(PjID: string){
    await firstValueFrom(this.deCollectionService.getDeCollectionInfo(PjID)).then( res => {
      if (res) {
        this.deCollectionInfo = res;
      }
    })

    await firstValueFrom(this.deCollectionService.getDeTasks(PjID)).then( res => {
      if (res) {
        this.deCollection = res;
        this.deCount =  this.deCollection.length;
      }
    });

  }

  async getDaColleciton(PjID: string){
    await firstValueFrom(this.daCollectionService.getDaCollectionInfo(PjID)).then( res => {
      if (res) {
        this.daCollectionInfo = res;
      }
    })

    await firstValueFrom(this.daCollectionService.getDaTasks(PjID)).then( res => {
      if (res) {
        this.daCollection = res;
        this.daCount =  this.daCollection.length;
      }
    });

  }
}




