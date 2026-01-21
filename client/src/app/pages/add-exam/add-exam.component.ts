import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';

import { ExamService } from '../../services/exam.service';  // Correct import for ExamService

@Component({
  selector: 'app-add-exam',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './add-exam.component.html',
  styleUrl: './add-exam.component.scss'
})
export class AddExamComponent {

  private readonly examService = inject(ExamService);
  private readonly router = inject(Router);
  private readonly toastr = inject(ToastrService);

  examForm = new FormGroup({
    name: new FormControl('', Validators.required),
    conductingBody: new FormControl('', Validators.required),
    examFee: new FormControl('', Validators.required),
    description: new FormControl('', Validators.required),
    examCode: new FormControl('', Validators.required),
    syllabus: new FormControl(''),
    language: new FormControl(''),
    examType: new FormControl(''),
    image: new FormControl(''),
    examDate: new FormControl('', Validators.required)
  });

  addExamDetails(): void {
    if (this.examForm.invalid) {
      this.toastr.warning('Please fill all required fields', 'Incomplete Form');
      this.examForm.markAllAsTouched();
      return;
    }

    this.examService.createExam(this.examForm.value).subscribe({
      next: () => {
        this.toastr.success('Exam added successfully', 'Success');
        this.examForm.reset();
        this.router.navigate(['/exam']);  // Adjust the redirect route
      },
      error: (err) => {
        console.error(err);
        this.toastr.error('Failed to add exam', 'Error');
      }
    });
  }

  cancel(): void {
    this.router.navigate(['/exam']);  // Redirect to exam list or another page
  }
}
