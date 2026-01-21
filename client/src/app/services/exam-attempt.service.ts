import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { apiurls } from '../api-urls';

@Injectable({
  providedIn: 'root'
})
export class ExamAttemptService {

  constructor(private readonly http: HttpClient) {}

  /* ============================
     USER APIs
  ============================ */

  /**
   * Get logged-in user's attempts
   */
  getMyAttempts(): Observable<any[]> {
    return this.http.get<any[]>(
      `${apiurls.examAttemptApi}/my-attempts`,
      { withCredentials: true }
    );
  }

  /**
   * Add a new mock attempt (user)
   */
 addMockAttempt(payload: {
  examId: number;
  sections: {
    sectionName: string;
    correct: number;
    wrong: number;
  }[];
}): Observable<any> {
  return this.http.post(
    `${apiurls.examAttemptApi}/add`,
    payload,
    { withCredentials: true }
  );
}


  /**
   * Get attempt details (sections + scores)
   */
  getAttemptDetails(attemptId: number): Observable<any> {
    return this.http.get(
      `${apiurls.examAttemptApi}/${attemptId}`,
      { withCredentials: true }
    );
  }

  /* ============================
     ADMIN APIs
  ============================ */

  /**
   * Admin: user summary with avg score & total attempts
   */
  getAdminUserSummary(): Observable<any[]> {
    return this.http.get<any[]>(
      `${apiurls.examAttemptApi}/admin/users`,
      { withCredentials: true }
    );
  }

  /**
   * Admin: all attempts of a specific user
   */
  getUserAttempts(userId: number): Observable<any[]> {
    return this.http.get<any[]>(
      `${apiurls.examAttemptApi}/admin/user/${userId}`,
      { withCredentials: true }
    );
  }

  /**
   * Admin: attempt detail (read-only)
   */
  getAdminAttemptDetail(attemptId: number): Observable<any> {
    return this.http.get(
      `${apiurls.examAttemptApi}/admin/attempt/${attemptId}`,
      { withCredentials: true }
    );
  }
}
