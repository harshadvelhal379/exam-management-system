import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AdminUserSummaryComponent } from './admin-user-summary/admin-user-summary.component';
import { UserAttemptTableComponent } from './user-attempt-table/user-attempt-table.component';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-attempted',
  standalone: true,
  imports: [
    CommonModule,
    AdminUserSummaryComponent,
    UserAttemptTableComponent
  ],
  templateUrl: './attempted.component.html'
})
export class AttemptedComponent {
  isAdmin = false;

  constructor(private readonly authService: AuthService) {
    this.isAdmin = this.authService.isAdmin();
  }
}
