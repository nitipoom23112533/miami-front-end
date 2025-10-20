import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AppHeaderComponent } from '../../shared/app-header/app-header.component';
import { RouterModule } from '@angular/router';
import { ProjectNameComponent } from '../../shared/project-name/project-name.component';
import { EmployeeService } from '../../service/employee.service';
import { MemberOfProject } from '../../shared/models/member.model';
import { firstValueFrom } from 'rxjs';
import { DataCollection} from '../../shared/models/data-collection.model';
import Swal from 'sweetalert2';
import dayjs from 'dayjs';
import { BaseChartDirective } from 'ng2-charts';
import { ChartConfiguration, ChartType } from 'chart.js';
import { Chart, CategoryScale, LinearScale, BarController, BarElement, Title, Tooltip, Legend  } from 'chart.js';
import ChartDataLabels from 'chartjs-plugin-datalabels';
import { QaqcCollectionService } from '../../service/qaqc-collection.service';
import { QaqcCollection } from '../../shared/models/qaqc-collection.model';
Chart.register(CategoryScale, LinearScale, BarController, BarElement, Title, Tooltip, Legend,ChartDataLabels );


@Component({
  selector: 'app-qaqc-completed',
  imports: [
    CommonModule,
    FormsModule,
    AppHeaderComponent,
    RouterModule,
    ProjectNameComponent,
    BaseChartDirective  
  ],
  templateUrl: './qaqc-completed.component.html',
  styleUrl: './qaqc-completed.component.css'
})
export class QaqcCompletedComponent {
  PJName = '';
  PjID = '';
  isLoading: boolean = false;
  isShow : boolean = false;
  Role = '';
  PMName = '';
  qaqcName : string[] = [];
  memberData : MemberOfProject[] = [];
  dataCollection : DataCollection = {} as DataCollection;
  qaqcCollection: QaqcCollection = { qc_collection: [], qa_collection: [] };
  fsResponsesQcCount: number = 0;
  fsResponsesQaCount: number = 0;

  totalTasks = 0;
  totalLatest = 0;
  completedTasks = 320;
  barChartType: ChartType = 'bar';
  barChartLabels: string[] = [];
  barChartData: ChartConfiguration['data']['datasets'] = [];
  barChartOptions: ChartConfiguration['options'] = {};
  chartPlugins = [ChartDataLabels];

  constructor(
    private qaqcCollectionService: QaqcCollectionService,
    private employeeService: EmployeeService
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
        await firstValueFrom(this.qaqcCollectionService.getQaqcCollectionInfo(this.PjID)).then( res => {
          if (res) {
            this.dataCollection = res;
            this.dataCollection.completed_date = dayjs(this.dataCollection.completed_date).format('YYYY-MM-DD');
            this.isShow = (this.dataCollection.is_completed === true) ? true : false;
          }
        })
        await firstValueFrom(this.employeeService.getMemberOfPj(this.PjID)).then( res => {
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
        })
        
        if (this.isShow === true) {
          await firstValueFrom(this.qaqcCollectionService.getFsResponsesQaqc(this.PjID)).then( res => {
            if (res) {
              this.qaqcCollection = res;
              this.fsResponsesQcCount = (this.qaqcCollection.qc_collection != null) ? this.qaqcCollection.qc_collection.length : 0;
              this.fsResponsesQaCount = (this.qaqcCollection.qa_collection != null) ? this.qaqcCollection.qa_collection.length : 0;
            }
          });
          
  
          this.Chart();
        }
        setTimeout(() => {
          this.isLoading = false;
        }, 1000); // 2000 มิลลิวินาที = 2 วินาที
      }

  async dataQaqcCompleted(){
    this.dataCollection.project_id = this.PjID;
          if (!this.dataCollection.completed_date) {
            Swal.fire({
              icon: "warning",
              text: "กรุณาเลือกวันที่เสร็จสิ้น QA/QC ข้อมูล",
              showConfirmButton: false,
              timer: 2500
            });
          }else if(!this.dataCollection.quota){
            Swal.fire({
              icon: "warning",
              text: "กรุณาใส่ Quota",
              showConfirmButton: false,
              timer: 2500
            });
          }else{
            this.isLoading = true;
            this.dataCollection.is_completed = true;
            await firstValueFrom(this.qaqcCollectionService.qaQcCollectionCompleted(this.dataCollection));
            Swal.fire({
              icon: "success",
              text: "QA/QC ข้อมูลเสร็จสิ้น",
              showConfirmButton: false,
              timer: 700
            }).then(() => {
              window.location.reload();
            });
          }
  }
  Chart() {
    this.totalTasks = this.dataCollection.quota;
    this.barChartLabels = ['total'];
    this.barChartData = [
      {
        label: 'QA',
        data: [this.fsResponsesQaCount],
        backgroundColor: '#FFC107',
      },
      {
        label: 'QC',
        data: [this.fsResponsesQcCount],
        backgroundColor: '#4CAF50',
      }
    ];

    this.barChartOptions = {
      indexAxis: 'y', // กราฟแนวนอน
      responsive: true,
      plugins: {
        legend: { position: 'top' },
        title: { display: true, text: `Total Quota : ${this.totalTasks}` },
        datalabels: {
          color: '#000',
          anchor: 'center',
          align: 'center',
          font: {
            weight: 'bold'
          },
          formatter: (value: number, context: any) => {
            if (value <= 5) {
              return '';
            }else if(value <= 20){
              const label = context.dataset.label;
              return `${value}`;
            }else{
              const label = context.dataset.label;
              return `${label} ${value}`;
            }
          }
        }
      },
      scales: {
        x: { max: this.totalTasks }
      }
    };
  }

}
