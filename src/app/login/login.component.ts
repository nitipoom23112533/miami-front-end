import { Component } from '@angular/core';
import { ApiService } from '../service/api.service';
import { ActivatedRoute,Router } from '@angular/router';
import { environment } from '../../environments/environment';



@Component({
    selector: 'app-login',
    imports: [],
    templateUrl: './login.component.html',
    styleUrl: './login.component.css'
})
export class LoginComponent {

  constructor(private apiService: ApiService,
    private route: ActivatedRoute,
    private router: Router){}

    opportalURL = environment.opportalURL;


  ngOnInit(){
    const token = this.route.snapshot.queryParamMap.get('token')
    if (token) {
      this.apiService.verifyToken(token).then(valid => {
        if (valid) {
          this.apiService.saveToken(token);
          this.router.navigate(['/dashboard']);
        } else {
          window.location.href = this.opportalURL;
        }
    });
    } else {
      setTimeout(() => {
        window.location.href = this.opportalURL;
      }, 1000);
    }
  }
}
