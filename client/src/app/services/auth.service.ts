import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { apiurls } from '../api-urls';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  http = inject(HttpClient);
  isLoggedIn$ = new BehaviorSubject<boolean>(false);

  registeredService(registerObj: any) {
    return this.http.post<any>(
      `${apiurls.authServiceApi}register`,
      registerObj,
      { withCredentials: true } // ✅ added
    );
  }

  loginService(loginObj: any) {
    return this.http.post<any>(
      `${apiurls.authServiceApi}login`,
      loginObj,
      { withCredentials: true } // ✅ THIS WAS MISSING
    );
  }

  getUserService(id: string) {
    return this.http.get<any>(
      `${apiurls.getUserApi}${id}`,
      { withCredentials: true }
    );
  }

  isLoggedIn() {
    return !!localStorage.getItem('user_Id');
    
  }

  isAdmin(): boolean {
  const user = localStorage.getItem('user');
  if (!user) return false;

  const parsedUser = JSON.parse(user);

  return parsedUser.isAdmin === true;
}

}
