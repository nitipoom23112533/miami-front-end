import { Injectable } from '@angular/core';
import { Storage, ref, uploadBytes, getDownloadURL } from '@angular/fire/storage';
import { from, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UploadFileService {

  constructor(private storage: Storage) {}

  uploadFile(file: File, path: string = 'uploads'): Observable<string> {
    const filePath = `${path}/${file.name}_${Date.now()}`;
    const fileRef = ref(this.storage, filePath);

    return from(
      uploadBytes(fileRef, file).then(() => getDownloadURL(fileRef))
    );
  }
}