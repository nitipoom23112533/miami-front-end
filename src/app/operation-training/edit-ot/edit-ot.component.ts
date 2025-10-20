import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { AppHeaderComponent } from '../../shared/app-header/app-header.component';
import { ProjectNameComponent } from '../../shared/project-name/project-name.component';

@Component({
  selector: 'app-edit-ot',
  imports: [
    AppHeaderComponent,
    ProjectNameComponent,
    RouterOutlet,
    FormsModule,
    RouterModule
  ],
  templateUrl: './edit-ot.component.html',
  styleUrl: './edit-ot.component.css'
})
export class EditOtComponent {
      PJName = '';
    PjID = '';
    isLoading: boolean = false;
    constructor() { }
  
    ngOnInit() {
        // this.isLoading = true;
        const PJName = localStorage.getItem('projectName');
        const PjID = localStorage.getItem('projectID');
        
        if (PJName){
          this.PJName = PJName;
        }
        if (PjID){
          this.PjID = PjID;
        }
        // setTimeout(() => {
        //   this.isLoading = false;
        // }, 1000);
      }
}
