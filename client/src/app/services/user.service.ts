import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class UserService {
  private api = 'http://localhost:8800/api/user';

  constructor(private readonly http: HttpClient) {}

  getUserById(id: number) {
    return this.http.get<any>(`${this.api}/getUser/${id}`, {
      withCredentials: true
    });
  }

  updateProfile(data: any) {
    return this.http.put(`${this.api}/updateProfile`, data, {
      withCredentials: true
    });
  }
}
