import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';

import { ExamService } from '../../services/exam.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export default class HomeComponent implements OnInit {

  private examService = inject(ExamService);
  private router = inject(Router);
  private toastr = inject(ToastrService);

  exams: any[] = [];
  filteredExams: any[] = [];

  searchTerm = '';

  ngOnInit(): void {
    this.loadExams();
  }

  loadExams(): void {
    this.examService.getExams().subscribe({
      next: (res) => {
        this.exams = res;
        this.filteredExams = res;
      },
      error: () => {
        this.toastr.error('Failed to load exams');
      }
    });
  }

  searchExams(): void {
    const term = this.searchTerm.toLowerCase();

    this.filteredExams = this.exams.filter(exam =>
      exam.name.toLowerCase().includes(term) ||
      exam.examCode.toLowerCase().includes(term) ||
      exam.conductingBody.toLowerCase().includes(term)
    );
  }

  viewExamDetails(id: number): void {
    this.router.navigate(['/exam-details', id]);
  }
}
