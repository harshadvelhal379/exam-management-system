import { CommonModule } from '@angular/common';
import { Component, OnInit, inject } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { MatMenuModule } from '@angular/material/menu';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { SettingsDialogComponent } from '../../pages/settings-dialog/settings-dialog.component';
import { ConfirmLogoutDialogComponent } from '../../pages/confirm-logout-dialog/confirm-logout-dialog.component';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MatMenuModule,
    MatButtonModule,
    MatIconModule,
    MatDialogModule
  ],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss'
})
export class HeaderComponent implements OnInit {

  loggedInUser: any = null;
  isLoggedIn = false;
  isAdmin = false;

  private readonly authService = inject(AuthService);
  private router = inject(Router);
  private dialog = inject(MatDialog);

  ngOnInit(): void {
    this.loadUser();

    // react to login/logout
    this.authService.isLoggedIn$.subscribe(() => {
      this.loadUser();
    });
  }

  private loadUser() {
    const user = localStorage.getItem('user');

    if (user) {
      this.loggedInUser = JSON.parse(user);
      this.isLoggedIn = true;
      this.isAdmin = this.loggedInUser?.isAdmin === true;
    } else {
      this.loggedInUser = null;
      this.isLoggedIn = false;
      this.isAdmin = false;
    }
  }

  openSettings() {
    this.dialog.open(SettingsDialogComponent, {
      width: '420px',
      autoFocus: true
    });
  }

  confirmLogout() {
    const dialogRef = this.dialog.open(ConfirmLogoutDialogComponent, {
      width: '360px',
      disableClose: true
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result === 'confirm') {
        this.logOut();
      }
    });
  }

  logOut() {
    localStorage.removeItem('user');
    localStorage.removeItem('user_Id');
    this.authService.isLoggedIn$.next(false);
    this.router.navigate(['/login']);
  }
}
