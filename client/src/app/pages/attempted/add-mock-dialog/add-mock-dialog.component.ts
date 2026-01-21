import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { ExamService } from '../../../services/exam.service';
import { ExamAttemptService } from '../../../services/exam-attempt.service';
import { ExamPattern, ExamPatternService } from '../../../services/exam-pattern.service';


@Component({
  selector: 'app-add-mock-dialog',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './add-mock-dialog.component.html',
  styleUrls: ['./add-mock-dialog.component.scss']
})
export class AddMockDialogComponent implements OnInit {

  @Output() close = new EventEmitter<boolean>();

  exams: any[] = [];
  sections: any[] = [];

  selectedExamId!: number;

  sectionInputs: {
    sectionName: string;
    correct: number;
    wrong: number;
  }[] = [];

  loading = false;

  constructor(
    private readonly examService: ExamService,
    private readonly attemptService: ExamAttemptService,
    private readonly toastr: ToastrService,
    private readonly examPatternService: ExamPatternService
  ) {}

  ngOnInit(): void {
    this.loadExams();
  }

  /* ============================
     Load exams
  ============================ */
  loadExams() {
    this.examService.getExams().subscribe({
      next: (res) => {
        this.exams = res;
      },
      error: () => {
        this.toastr.error('Failed to load exams');
      }
    });
  }
// onExamChange() {
//   this.sectionInputs = [];

//   if (!this.selectedExamId) return;

//   this.examPatternService
//     .getPatternByExamId(this.selectedExamId)
//     .subscribe({
//       next: (pattern: any) => {
//         this.sectionInputs = pattern.sections.map((s: any) => ({
//           sectionName: s.name,
//           correct: 0,
//           wrong: 0
//         }));
//       },

//       error: (err) => {
//         console.error('Pattern API failed, using mock data');

//         // ✅ FALLBACK MOCK DATA
//         if (this.selectedExamId === '12') { // SSC MTS
//           this.sectionInputs = [
//             { sectionName: 'Maths', correct: 0, wrong: 0 },
//             { sectionName: 'Reasoning', correct: 0, wrong: 0 }
//           ];
//         }

//         if (this.selectedExamId === '10') { // SSC CGL
//           this.sectionInputs = [
//             { sectionName: 'Quantitative Aptitude', correct: 0, wrong: 0 },
//             { sectionName: 'Reasoning', correct: 0, wrong: 0 },
//             { sectionName: 'English', correct: 0, wrong: 0 },
//             { sectionName: 'GK', correct: 0, wrong: 0 }
//           ];
//         }
//       }
//     });
// }




  /* ============================
     Submit mock attempt
  ============================ */
  submit() {
    if (!this.selectedExamId || this.sectionInputs.length === 0) {
      this.toastr.warning('Please select exam and enter scores');
      return;
    }

    const payload = {
      examId: this.selectedExamId,
      sections: this.sectionInputs
    };

    this.loading = true;

    this.attemptService.addMockAttempt(payload).subscribe({
      next: () => {
        this.toastr.success('Mock attempt added successfully');
        this.close.emit(true);
      },
      error: (err) => {
        this.loading = false;
        this.toastr.error(err?.error?.message || 'Failed to add attempt');
      }
    });
  }

  cancel() {
    this.close.emit(false);
  }
}
