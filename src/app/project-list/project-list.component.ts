import { Component } from '@angular/core';
import { NgFor, CommonModule,DecimalPipe  } from '@angular/common';
import { NgSelectModule } from '@ng-select/ng-select';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { AuthService } from '../service/auth.service';
import { JwtToken } from '../shared/models/jwt-token.model';
import { NgIf } from '@angular/common';
import { ProjectData } from '../shared/models/project.model';
import { ProjectService } from '../service/project.service';
import { Subscription } from 'rxjs';
import { Router, ActivatedRoute } from '@angular/router';
import { environment } from '../../environments/environment';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faTimesCircle, faCheckCircle, faArchive, faTrash } from '@fortawesome/free-solid-svg-icons';
import { NgbPaginationModule } from '@ng-bootstrap/ng-bootstrap';
import { AppHeaderComponent } from '../shared/app-header/app-header.component';
import { ApiService } from '../service/api.service';

@Component({
    selector: 'app-project-list',
    standalone: true,   // เพิ่มตรงนี้
    imports: [
      FormsModule, 
      RouterModule,
      NgFor,
      CommonModule,
      NgIf,
      DecimalPipe,
      FontAwesomeModule,
      NgbPaginationModule,
      NgSelectModule,
      AppHeaderComponent
    ],
    templateUrl: './project-list.component.html',
    styleUrl: './project-list.component.css'
})
export class ProjectListComponent {
  pjName: string = '';
  pdUID: string = '';

  projectID: number = 0;
  projectName: string = '';

  user: JwtToken = {} as JwtToken;
  showCreateProject: boolean = false;
  data: ProjectData[] = [];
  page : number = 1;
  pageSize = environment.pageSize;
  projects: ProjectData[] = [];
  statusSub: Subscription | null = null;
  faTimesCircle = faTimesCircle;
  faCheckCircle = faCheckCircle;
  faArchive = faArchive;
  faTrash = faTrash;
  
  isLoading = false;

  directors: { value: string; label: string }[] = [];
  constructor(
    private authService: AuthService,
    private projectService: ProjectService,
    private router: Router,
    private route: ActivatedRoute,
    private apiService: ApiService
  ) {}
get items(): ProjectData[] {
    return this.data.slice((this.page - 1) * this.pageSize, (this.page - 1) * this.pageSize + this.pageSize);
  }

  ngOnInit() {
    this.isLoading = true;

    const user = this.authService.getUser();
    if (user) {
        this.user = user;
      } else {
        // กรณีไม่มี user (null)
        // คุณอาจจะ redirect ไปหน้า login หรือกำหนดค่า default
        this.user = {} as JwtToken; // หรือ handle ตามที่เหมาะสม
      }
      this.statusSub = this.route.paramMap.subscribe({
        next: params => {
          this.getProjects(params.get('status') ?? 'active');
          setTimeout(() => {
            this.isLoading = false;
          }, 1000); // 2000 มิลลิวินาที = 2 วินาที
        }
      });

    // if (['Project Director', 'Project Manager', 'Research Executive', 'Que'].indexOf(this.user.position) !== -1 || this.user.isAdmin) {
    //   this.showCreateProject = true;
    // }
  }

  getProjects(status: string){
    this.projectService.getProjects(status)
    .subscribe(projects =>{
      this.page = 1
      this.projects = projects || []
      this.onSearch()
      this.directors = [];
      this.projects.forEach(x => {
        x.directors?.forEach(d => {
          if (this.directors.findIndex(e => e.value === d.uid) === -1) {
            this.directors.push({ value: d.uid, label: d.fullname });
          }
        });
      });
    })
    
  }
  onSearch(query: string = '', directorUID: string = '') {
    this.isLoading = true;

    if (!query && !directorUID) {
      this.data = this.projects;
      setTimeout(() => {this.isLoading = false;}, 1500); // 2000 มิลลิวินาที = 2 วินาที
      return;
    }
    let x1 = this.projects;
    let x2 = this.projects;
    if (directorUID) {
      x1 = this.projects.filter(x => x.directors && x.directors.findIndex(e => e.uid === directorUID) !== -1);
    }
    if (query) {
      query = query.toLowerCase();
      x2 = this.projects.filter(x => x.name.toLowerCase().includes(query));
    }
    this.data = x1.filter(x => x2.includes(x));
    setTimeout(() => {this.isLoading = false;}, 1500); // 2000 มิลลิวินาที = 2 วินาที
  }

  clear() {
    this.pjName = '';
    this.pdUID = '';
    this.onSearch()
  }

  gotoProject(project: ProjectData) {
    if (project.status !== 'active') {
      return;
    }
    this.projectName = project.name;
    this.projectID = project.id;
    this.apiService.saveprojectName(this.projectName);
    this.apiService.saveprojectID(this.projectID);
    this.projectService.createMemberAndStage(project).subscribe({
      next: res => {
        this.router.navigate([`/dashboard/projects/${this.projectID}/summary`]);
      }
    });
  }
}
