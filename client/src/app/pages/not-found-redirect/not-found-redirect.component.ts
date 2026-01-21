import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-not-found-redirect',
  standalone: true,
  imports: [],
  templateUrl: './not-found-redirect.component.html',
  styleUrl: './not-found-redirect.component.scss'
})

export class NotFoundRedirectComponent {
  private readonly router = inject(Router);
  private readonly auth = inject(AuthService);

  constructor() {
    if (!this.auth.isLoggedIn()) {
      this.router.navigate(['/login']);
    } else if (this.auth.isAdmin()) {
      this.router.navigate(['/admin/exams']);
    } else {
      this.router.navigate(['/user/home']);
    }
  }
}
