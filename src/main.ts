import { bootstrapApplication } from '@angular/platform-browser';
import { AppComponent } from './app/app.component';
import { routes } from './app/app.routes';
import { provideRouter } from '@angular/router';
import { provideHttpClient, withInterceptors } from '@angular/common/http'; // ✅ เพิ่ม withInterceptors
import { AuthInterceptor } from './auth.interceptor';
import { provideToastr } from 'ngx-toastr';
import { importProvidersFrom } from '@angular/core';
import { BrowserAnimationsModule, provideAnimations } from '@angular/platform-browser/animations';
import { environment } from './environments/environment';
import { provideFirebaseApp, initializeApp } from '@angular/fire/app';
import { provideStorage, getStorage } from '@angular/fire/storage'; // ✅ เพิ่มตัวนี้

bootstrapApplication(AppComponent, {
  providers: [
    provideFirebaseApp(() => initializeApp(environment.firebaseConfig)),
    provideStorage(() => getStorage()),
    provideRouter(routes),
    provideHttpClient(
      withInterceptors([AuthInterceptor]) // ✅ ใช้ interceptor อย่างถูกต้อง
    ),
    provideToastr(),
    provideAnimations(),
    importProvidersFrom(BrowserAnimationsModule)
  ],
});