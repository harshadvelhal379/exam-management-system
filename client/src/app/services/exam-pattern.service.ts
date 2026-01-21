import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ExamPatternService {

  private readonly baseUrl = 'http://localhost:8800/api/exam-pattern';

  constructor(private readonly http: HttpClient) {}

  getPatternByExam(examId: number): Observable<ExamPattern> {
    return this.http.get<ExamPattern>(
      `${this.baseUrl}/${examId}`,
      { withCredentials: true }
    );
  }
}

/* ========= TYPES ========= */

export interface ExamPattern {
  examId: number;
  sections: ExamPatternSection[];
}

export interface ExamPatternSection {
  name: string;
  totalQuestions: number;
  marksPerQuestion: number;
  negativeMarks: number;
}
