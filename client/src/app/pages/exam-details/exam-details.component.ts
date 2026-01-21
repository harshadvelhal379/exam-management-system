

import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ExamService } from '../../services/exam.service';

@Component({
  selector: 'app-exam-details',
  standalone: true,
  imports: [],
  templateUrl: './exam-details.component.html',
  styleUrl: './exam-details.component.scss'
})

export class ExamDetailsComponent implements OnInit {
  exam: any;
  isAdmin = false;

  constructor(
    private examService: ExamService,
    private route: ActivatedRoute
  ) {}

  ngOnInit() {
    const examId = +this.route.snapshot.paramMap.get('id')!;
    this.loadExam(examId);
    this.isAdmin = /* logic to check if the user is an admin */;
  }

  loadExam(examId: number) {
    this.examService.getExam(examId).subscribe((exam) => {
      this.exam = exam;
    });
  }
}
