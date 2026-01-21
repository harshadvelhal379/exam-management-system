// suggestion.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Suggestion {
  id: number;
  examCode: string;
  title: string;
  description: string;
  isActive: boolean;
  createdAt: string;
}

@Injectable({ providedIn: 'root' })
export class SuggestionService {

  private readonly baseUrl = 'http://localhost:8800/api/suggestions';

  constructor(private http: HttpClient) {}

  // ===== ADMIN =====
  getAll(): Observable<Suggestion[]> {
    return this.http.get<Suggestion[]>(this.baseUrl, {
      withCredentials: true
    });
  }

  add(payload: Partial<Suggestion>): Observable<Suggestion> {
    return this.http.post<Suggestion>(this.baseUrl, payload, {
      withCredentials: true
    });
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`, {
      withCredentials: true
    });
  }

  toggle(id: number): Observable<Suggestion> {
    return this.http.put<Suggestion>(
      `${this.baseUrl}/${id}/toggle`,
      {},
      { withCredentials: true }
    );
  }

  // ===== USER (PUBLIC) =====
  getForUser(examCode: string): Observable<Suggestion[]> {
    return this.http.get<Suggestion[]>(
      `${this.baseUrl}/public/${examCode}`
    );
  }
}
