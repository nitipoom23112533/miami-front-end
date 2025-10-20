import { Component } from '@angular/core';

@Component({
  selector: 'app-project-name',
  imports: [],
  templateUrl: './project-name.component.html',
  styleUrl: './project-name.component.css'
})
export class ProjectNameComponent {
  pjName: string = '';
   ngOnInit(){
    const pjName = localStorage.getItem('projectName');
    if (pjName) {
      this.pjName = pjName;
    }else{
      this.pjName = '';
    }
   }
}
