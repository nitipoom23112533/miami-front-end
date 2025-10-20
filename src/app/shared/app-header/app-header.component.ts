import { Component, OnInit, HostListener, Input, Output, EventEmitter } from '@angular/core';
import { NgIf } from '@angular/common';
import { JwtToken } from '../models/jwt-token.model';
import { environment } from '../../../environments/environment';
import { AuthService } from '../../service/auth.service'
import { ApiService } from '../../service/api.service';
import { RouterModule } from '@angular/router';
import { NgbDropdownModule } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-header',
  imports: [
    NgIf,
    RouterModule,
    NgbDropdownModule
  ],
  standalone: true,   // ✅ ต้องมี
  templateUrl: './app-header.component.html',
  styleUrl: './app-header.component.css'
})
export class AppHeaderComponent {

  isMobile = false

  @Input()
  showMenu = false;

  @Output()
  toggleMenu = new EventEmitter<void>();

  user: JwtToken = {} as JwtToken;

  opportalURL = environment.opportalURL;

  constructor(
    private authService: AuthService,
    private apiService: ApiService
  ) {}

  ngOnInit() {
    this.isMobile = window.innerWidth <= 767;
    const user = this.authService.getUser();
    if (user) {
      this.user = user;
    } else {
      // กรณีไม่มี user (null)
      // คุณอาจจะ redirect ไปหน้า login หรือกำหนดค่า default
      // this.user = {} as JwtToken; // หรือ handle ตามที่เหมาะสม
    }
  }

  @HostListener('window:resize', ['$event'])
  onResize(event: any) {
    this.isMobile = window.innerWidth <= 767;
  }
  
  onToggleMenu() {
    this.toggleMenu.emit();
  }

  logout() {
    this.apiService.clearToken();
    window.location.href = environment.opportalURL

  }

}
