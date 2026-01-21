import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ToastrService } from 'ngx-toastr';

import { ExamService } from '../../services/exam.service';

@Component({
  selector: 'app-edit-exam',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './edit-exam.component.html',
  styleUrl: './edit-exam.component.scss'
})
export class EditExamComponent implements OnInit {

  private readonly fb = inject(FormBuilder);
  private readonly route = inject(ActivatedRoute);
  private readonly examService = inject(ExamService);
  private readonly router = inject(Router);
  private readonly toastr = inject(ToastrService);

  examForm!: FormGroup;
  examId!: number;
  loading = true;

  ngOnInit(): void {
    this.examId = Number(this.route.snapshot.paramMap.get('id'));

    this.examForm = this.fb.group({
      name: ['', Validators.required],
      conductingBody: ['', Validators.required],
      examFee: [0, [Validators.required, Validators.min(0)]],
      examCode: ['', Validators.required],
      description: ['', Validators.required],
      syllabus: [''],
      language: [''],
      examType: [''],
      image: [''],
      examDate: ['', Validators.required]
    });

    this.loadExam();
  }

  loadExam(): void {
    this.examService.getExam(this.examId).subscribe({
      next: (exam) => {
        this.examForm.patchValue(exam);
        this.loading = false;
      },
      error: (err) => {
        console.error('Failed to load exam', err);
        this.toastr.error('Failed to load exam details', 'Error');
        this.router.navigate(['/admin/exam']);
      }
    });
  }

  updateExam(): void {
    if (this.examForm.invalid) {
      this.examForm.markAllAsTouched();
      this.toastr.warning(
        'Please fix the highlighted fields',
        'Invalid Form'
      );
      return;
    }

    this.examService.updateExam(this.examId, this.examForm.value).subscribe({
      next: () => {
        this.toastr.success(
          'Exam updated successfully',
          'Success'
        );
        this.router.navigate(['/admin/exam']);
      },
      error: (err) => {
        console.error('Update failed', err);
        this.toastr.error(
          'Failed to update exam',
          'Error'
        );
      }
    });
  }

  goBack(): void {
      this.router.navigate(['/admin/exams']);
    }
}
