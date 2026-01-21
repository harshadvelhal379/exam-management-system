import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class SyllabusService {
  private baseUrl = 'http://localhost:8800/api/syllabus';

  constructor(private http: HttpClient) {}

  /* ADMIN */
  create(payload: any): Observable<any> {
    return this.http.post(this.baseUrl, payload, { withCredentials: true });
  }

  update(id: number, payload: any): Observable<any> {
    return this.http.put(`${this.baseUrl}/${id}`, payload, { withCredentials: true });
  }

  delete(id: number): Observable<any> {
    return this.http.delete(`${this.baseUrl}/${id}`, { withCredentials: true });
  }

  /* USER */
  getByExam(examCode: string): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/exam/${examCode}`, { withCredentials: true });
  }

  toggleChapter(syllabusId: number): Observable<any> {
    return this.http.post(`${this.baseUrl}/toggle/${syllabusId}`, {}, { withCredentials: true });
  }

  getProgress(examCode: string): Observable<any> {
    return this.http.get(`${this.baseUrl}/progress/${examCode}`, { withCredentials: true });
  }
}
