import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AppHeaderComponent } from '../../shared/app-header/app-header.component';
import { RouterModule } from '@angular/router';
import { ProjectNameComponent } from '../../shared/project-name/project-name.component';
import { EmployeeService } from '../../service/employee.service';
import { MemberOfProject } from '../../shared/models/member.model';
import { firstValueFrom } from 'rxjs';
import { DataCollection,DashboardLogs,SsAndFsResponses } from '../../shared/models/data-collection.model';
import { DataCollectionService } from '../../service/data-collection.service';
import Swal from 'sweetalert2';
import dayjs from 'dayjs';
import { BaseChartDirective } from 'ng2-charts';
import { ChartConfiguration, ChartType } from 'chart.js';
import { Chart, CategoryScale, LinearScale, BarController, BarElement, Title, Tooltip, Legend  } from 'chart.js';
import ChartDataLabels from 'chartjs-plugin-datalabels';
Chart.register(CategoryScale, LinearScale, BarController, BarElement, Title, Tooltip, Legend,ChartDataLabels );




@Component({
  selector: 'app-data-collection-start',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    AppHeaderComponent,
    RouterModule,
    ProjectNameComponent,
    BaseChartDirective  

  ],
  templateUrl: './data-collection-start.component.html',
  styleUrl: './data-collection-start.component.css'
})
export class DataCollectionStartComponent {
  
PJName = '';
    PjID = '';
    isLoading: boolean = false;
    isShow : boolean = false;
    Role = '';
    FWName :string[] = [];
    PMName = '';
    memberData : MemberOfProject[] = [];
    dataCollection : DataCollection = {} as DataCollection;
    dashboardLogs : DashboardLogs = {} as DashboardLogs;
    ssResponses : SsAndFsResponses[] = [];
    ssResponsesCount : number = 0;
    fsResponses : SsAndFsResponses[] = [];
    fsResponsesCount : number = 0;



    // ประกาศตัวแปรกราฟ
    totalTasks = 0;
    totalLatest = 0;
    completedTasks = 320;

    barChartType: ChartType = 'bar';
    barChartLabels: string[] = [];
    barChartData: ChartConfiguration['data']['datasets'] = [];
    barChartOptions: ChartConfiguration['options'] = {};
    chartPlugins = [ChartDataLabels];

    constructor(
      private employeeService: EmployeeService
      ,private dataCollectionService: DataCollectionService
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
      await firstValueFrom(this.dataCollectionService.getdataCollectionInfo(this.PjID)).then( res => {
        if (res) {
          this.dataCollection = res;
          this.dataCollection.start_date = dayjs(this.dataCollection.start_date).format('YYYY-MM-DD');
          this.isShow = (this.dataCollection.is_start === true) ? true : false;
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
          if (member.role === 'Fieldwork Manager') {
            this.FWName.push(member.firstname + ' ' + member.lastname);
          }
        }
        
        if (this.FWName.length > 0) {
          this.Role = 'Fieldwork Manager'
        }
      })
      
      
      if (this.isShow === true) {
        await firstValueFrom(this.dataCollectionService.getDashboardLogs(this.PjID)).then( res => {
          if (res) {
            this.dashboardLogs = res;
          }
        })
        await firstValueFrom(this.dataCollectionService.getSsResponses(this.PjID)).then( res => {
          if (res) {
            this.ssResponses = res;
            this.ssResponsesCount = this.ssResponses.length;
          }
        })
        await firstValueFrom(this.dataCollectionService.getFsResponses(this.PjID)).then( res => {
          if (res) {
            this.fsResponses = res;
            this.fsResponsesCount = this.fsResponses.length;
          }
        })
        this.Chart();
      }
      setTimeout(() => {
        this.isLoading = false;
      }, 1000); // 2000 มิลลิวินาที = 2 วินาที
    }

    async dataCollectionStart(){
      this.dataCollection.project_id = this.PjID;
      if (!this.dataCollection.start_date) {
        Swal.fire({
          icon: "warning",
          text: "กรุณาเลือกวันที่เก็บข้อมูล",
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
      }else if(!this.dataCollection.day){
        Swal.fire({
          icon: "warning",
          text: "กรุณาใส่จำนวนวันเก็บข้อมูล",
          showConfirmButton: false,
          timer: 2500
        });
      }else{
        this.isLoading = true;
        this.dataCollection.is_start = true;
        await firstValueFrom(this.dataCollectionService.dataCollectionStart(this.dataCollection));
        Swal.fire({
          icon: "success",
          text: "เริ่มการเก็บข้อมูล",
          showConfirmButton: false,
          timer: 700
        }).then(() => {
          window.location.reload();
        });
      }
    }
  Chart() {
    this.totalTasks = this.dataCollection.quota;
    this.totalLatest = Math.abs(this.fsResponsesCount - this.ssResponsesCount);

    this.barChartLabels = ['total'];
    this.barChartData = [
      {
        label: 'monitor',
        data: [this.totalLatest],
        backgroundColor: '#FFC107',
      },
      {
        label: 'completed',
        data: [this.fsResponsesCount],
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
