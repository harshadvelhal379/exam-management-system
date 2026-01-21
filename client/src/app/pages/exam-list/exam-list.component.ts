import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';

import { ExamService } from '../../services/exam.service';
import { DeleteExamComponent } from '../delete-exam/delete-exam.component';

@Component({
  selector: 'app-exam-list',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule
  ],
  templateUrl: './exam-list.component.html',
  styleUrl: './exam-list.component.scss'
})
export class ExamListComponent implements OnInit {

  private readonly examService = inject(ExamService);
  private readonly dialog = inject(MatDialog);

  exams: any[] = [];
  loading = false;

  // SORT STATE
  sortColumn: string | null = null;
  sortDirection: 'asc' | 'desc' = 'asc';

  ngOnInit(): void {
    this.loadExams();
  }

  loadExams(): void {
    this.loading = true;

    this.examService.getExams().subscribe({
      next: (res) => {
        this.exams = res;
        this.loading = false;
      },
      error: (err) => {
        console.error('Failed to load exams', err);
        this.loading = false;
      }
    });
  }

  /* =====================
     SORTING LOGIC
  ===================== */

  sortBy(column: string): void {
    if (this.sortColumn === column) {
      this.sortDirection = this.sortDirection === 'asc' ? 'desc' : 'asc';
    } else {
      this.sortColumn = column;
      this.sortDirection = 'asc';
    }

    this.exams = [...this.exams].sort((a, b) => {
      let valueA = a[column];
      let valueB = b[column];

      // handle date
      if (column === 'examDate') {
        valueA = new Date(valueA).getTime();
        valueB = new Date(valueB).getTime();
      }

      // handle string
      if (typeof valueA === 'string') {
        valueA = valueA.toLowerCase();
        valueB = valueB.toLowerCase();
      }

      if (valueA < valueB) {
        return this.sortDirection === 'asc' ? -1 : 1;
      }
      if (valueA > valueB) {
        return this.sortDirection === 'asc' ? 1 : -1;
      }
      return 0;
    });
  }

  getSortIcon(column: string): string {
    if (this.sortColumn !== column) {
      return '↕';
    }
    return this.sortDirection === 'asc' ? '↑' : '↓';
  }

  /* =====================
     DELETE
  ===================== */

  openDeleteDialog(examId: number): void {
    this.dialog.open(DeleteExamComponent, {
      width: '420px',
      disableClose: true,
      data: { examId }
    }).afterClosed().subscribe(deleted => {
      if (deleted) {
        this.loadExams();
      }
    });
  }
}
