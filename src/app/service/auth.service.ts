import { Injectable } from "@angular/core";
import { JwtToken } from '../shared/models/jwt-token.model';
import jwt_decode from 'jwt-decode';
import {ApiService} from './api.service'

@Injectable({
    providedIn: 'root'
})

export class AuthService {
    constructor(
        private apiService: ApiService) {}
    getUser(): JwtToken | null {
        const token = this.apiService.getToken(); // ← อย่าลืม `()` ที่ท้ายฟังก์ชัน
        if (!token) {
            return null;
        }
    return jwt_decode(token);
}

}