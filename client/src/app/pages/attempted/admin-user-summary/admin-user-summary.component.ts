import { Component, OnInit } from '@angular/core';
import { ExamAttemptService } from '../../../services/exam-attempt.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-admin-user-summary',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './admin-user-summary.component.html',
  styleUrl: './admin-user-summary.component.scss'
})
export class AdminUserSummaryComponent implements OnInit {

  users: any[] = [];

  constructor(private readonly attemptService: ExamAttemptService) {}

  ngOnInit() {
    this.loadUsers();
  }

  loadUsers() {
    this.attemptService.getAdminUserSummary().subscribe((res: any[]) => {
      this.users = res;
    });
  }

  viewUser(userId: number) {
    // open modal / route to detailed view
  }
}
