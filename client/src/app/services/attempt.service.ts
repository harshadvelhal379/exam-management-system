import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface SectionInput {
  sectionName: string;
  correct: number;
  wrong: number;
}

@Injectable({ providedIn: 'root' })
export class AttemptService {
  private readonly baseUrl = 'http://localhost:8800/api';

  constructor(private readonly http: HttpClient) {}

  createAttempt(payload: {
    examId: number;
    sections: SectionInput[];
  }): Observable<any> {
    return this.http.post(`${this.baseUrl}/attempts`, payload, {
      withCredentials: true
    });
  }

  getMyAttempts(): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/mock/my`, {
      withCredentials: true
    });
  }
}
