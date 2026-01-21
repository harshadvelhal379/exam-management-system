import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ExamAttemptService } from '../../../services/exam-attempt.service';
import { AddMockDialogComponent } from '../add-mock-dialog/add-mock-dialog.component';

@Component({
  selector: 'app-user-attempt-table',
  standalone: true,
  imports: [
    CommonModule,
    AddMockDialogComponent // ✅ IMPORTANT
  ],
  templateUrl: './user-attempt-table.component.html',
  styleUrls: ['./user-attempt-table.component.scss']
})
export class UserAttemptTableComponent implements OnInit {

  attempts: any[] = [];
  showAddMockDialog = false;

  constructor(private readonly attemptService: ExamAttemptService) {}

  ngOnInit(): void {
    this.loadAttempts();
  }

  loadAttempts() {
    this.attemptService.getMyAttempts().subscribe(res => {
      this.attempts = res;
    });
  }

  openAddMockDialog() {
    this.showAddMockDialog = true;
  }

  closeDialog(refresh?: boolean) {
    this.showAddMockDialog = false;

    if (refresh) {
      this.loadAttempts();
    }
  }

  viewAttempt(id: number) {
    console.log('View attempt', id);
  }
}
