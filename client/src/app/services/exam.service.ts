import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ExamService {

  private readonly baseUrl = 'http://localhost:8800/api/exam';  // Adjust the API base URL

  constructor(private readonly http: HttpClient) {}

  // Fetch all exams
  getExams(): Observable<any> {
    return this.http.get(`${this.baseUrl}/getAllExams`);
  }

  // Fetch a single exam by ID
  getExam(id: number): Observable<any> {
    return this.http.get(`${this.baseUrl}/getExam/${id}`);
  }

  // Create a new exam
  createExam(exam: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/createExam`, exam,
         { withCredentials: true } //  REQUIRED
    );
  }

  // Update an existing exam
  updateExam(id: number, exam: any): Observable<any> {
    return this.http.put(`${this.baseUrl}/updateExam/${id}`, exam,
         { withCredentials: true }
    );
    
  }

  // Delete an exam by ID
  deleteExam(id: number): Observable<any> {
    return this.http.delete(`${this.baseUrl}/deleteExam/${id}`, { withCredentials: true });
  }
}
