import { Component } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { AppHeaderComponent } from '../../shared/app-header/app-header.component';
import { RouterModule } from '@angular/router';
import { ProjectNameComponent } from '../../shared/project-name/project-name.component';
import { NgIf } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DataCollection,SsAndFsResponses } from '../../shared/models/data-collection.model';
import Swal from 'sweetalert2';
import dayjs from 'dayjs';
import { MemberOfProject } from '../../shared/models/member.model';
import { EmployeeService } from '../../service/employee.service';
import { DeCollectionService } from '../../service/de-collection.service';
import { BaseChartDirective } from 'ng2-charts';
import { ChartConfiguration, ChartType } from 'chart.js';
import { Chart, CategoryScale, LinearScale, BarController, BarElement, Title, Tooltip, Legend  } from 'chart.js';
import ChartDataLabels from 'chartjs-plugin-datalabels';
Chart.register(CategoryScale, LinearScale, BarController, BarElement, Title, Tooltip, Legend,ChartDataLabels );

@Component({
  selector: 'app-de-collection-start',
  imports: [
    AppHeaderComponent,
    RouterModule,
    ProjectNameComponent,
    NgIf,
    BaseChartDirective,
    FormsModule  
  ],
  templateUrl: './de-collection-start.component.html',
  styleUrl: './de-collection-start.component.css'
})
export class DeCollectionStartComponent {
  PJName = '';
  PjID = '';
  isLoading: boolean = false;
  isShow : boolean = true;
  Role = '';
  PMName = '';
  deName : string[] = [];
  memberData : MemberOfProject[] = []
  dataCollection : DataCollection = {} as DataCollection;
  deCollection: SsAndFsResponses[] =[];
  deCount: number = 0;


  totalTasks = 0;
  totalLatest = 0;
  completedTasks = 320;
  barChartType: ChartType = 'bar';
  barChartLabels: string[] = [];
  barChartData: ChartConfiguration['data']['datasets'] = [];
  barChartOptions: ChartConfiguration['options'] = {};
  chartPlugins = [ChartDataLabels];

  constructor(
    private employeeService: EmployeeService,
    private deCollectionService: DeCollectionService
  ) { }

  async ngOnInit() {
    
    this.isLoading =  true;
     const PjID = localStorage.getItem('projectID');
    if (PjID){
      this.PjID = PjID;
    }
   const PJName = localStorage.getItem('projectName');
    if (PJName){
      this.PJName = PJName;
    }
    await firstValueFrom(this.deCollectionService.getDeCollectionInfo(this.PjID)).then( res => {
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
            if (member.role === 'Senior Data Entry' || member.role === 'Data Entry') {
              this.deName.push(member.firstname + ' ' + member.lastname);
            }
          }
          if (this.deName.length > 0) {
              this.Role = "Data Entry Supervisor";
          }
      })
      
    if (this.isShow === true) {
      await firstValueFrom(this.deCollectionService.getDeTasks(this.PjID)).then( res => {
        if (res) {
          this.deCollection = res;
          this.deCount =  this.deCollection.length;
        }
      });
      this.Chart();
    }
    

    setTimeout(() => {
      this.isLoading = false;
    }, 1000);
  }

  async deCollectionStart(){
        this.dataCollection.project_id = this.PjID;
        if (!this.dataCollection.start_date) {
          Swal.fire({
            icon: "warning",
            text: "กรุณาเลือกวันที่เริ่ม Data Entry",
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
            text: "กรุณาใส่จำนวนวัน Data Entry",
            showConfirmButton: false,
            timer: 2500
          });
        }else{
          this.isLoading = true;
          this.dataCollection.is_start = true;
          await firstValueFrom(this.deCollectionService.deCollectionStart(this.dataCollection));
          Swal.fire({
            icon: "success",
            text: "เริ่ม Data Entry",
            showConfirmButton: false,
            timer: 700
          }).then(() => {
            window.location.reload();
          });
        }
      }
  Chart() {
    this.totalTasks = 500;
    this.barChartLabels = ['total'];
    this.barChartData = [
      {
        label: 'DE',
        data: [this.deCount],
        backgroundColor: '#FFC107',
      },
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
