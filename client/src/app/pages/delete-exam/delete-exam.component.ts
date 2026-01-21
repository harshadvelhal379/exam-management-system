import { Component, inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef, MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { ToastrService } from 'ngx-toastr';

import { ExamService } from '../../services/exam.service';

@Component({
  selector: 'app-delete-exam',
  standalone: true,
  templateUrl: './delete-exam.component.html',
  styleUrl: './delete-exam.component.scss',
  imports: [MatDialogModule, MatButtonModule]
})
export class DeleteExamComponent {

  private readonly examService = inject(ExamService);
  private readonly toastr = inject(ToastrService);
  private readonly dialogRef = inject(MatDialogRef<DeleteExamComponent>);
  private readonly data = inject(MAT_DIALOG_DATA);

  examId: number = this.data.examId;
  loading = false;

  confirmDelete(): void {
    if (this.loading) return;

    this.loading = true;

    this.examService.deleteExam(this.examId).subscribe({
      next: () => {
        this.toastr.success('Exam deleted successfully', 'Success');
        this.dialogRef.close(true);
      },
      error: () => {
        this.toastr.error('Failed to delete exam', 'Error');
        this.loading = false;
      }
    });
  }

  cancel(): void {
    this.dialogRef.close(false);
  }
}
