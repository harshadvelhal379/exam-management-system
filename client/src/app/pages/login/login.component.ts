import { CommonModule } from '@angular/common';
import { Component, OnInit, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export default class LoginComponent implements OnInit {

  private readonly fb = inject(FormBuilder);
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);
  private readonly toastr = inject(ToastrService);

  loginForm!: FormGroup;

  ngOnInit(): void {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required]
    });
  }

  login(): void {
    if (this.loginForm.invalid) {
      this.toastr.warning('Please enter valid email and password', 'Invalid Form');
      return;
    }

    this.authService.loginService(this.loginForm.value).subscribe({
      next: (res: any) => {

        // ✅ Build user object (PostgreSQL)
        const userData = {
          id: res.data.id,
          username: res.data.username,
          email: res.data.email,
          isAdmin: res.data.isAdmin,
          roles: res.data.Roles?.map((r: any) => r.role) || []
        };

        // ✅ Store user session
        localStorage.setItem('user', JSON.stringify(userData));
        localStorage.setItem('isLoggedIn', 'true');
        localStorage.setItem('user_Id', String(res.data.id?.toString()));

        // ✅ Notify app
        this.authService.isLoggedIn$.next(true);

        // ✅ Success toast
        this.toastr.success(
          `Welcome back, ${userData.username}!`,
          'Logged in Successfully'
        );
console.log("logged in");

        // ✅ Redirect immediately
        if (userData.isAdmin) {
          this.router.navigate(['/admin']);
        } else {
          this.router.navigate(['/user']); // 👈 tabs layout
        }


        this.loginForm.reset();
      },
      error: (err) => {
        console.error(err);

        // ❌ Error toast
        this.toastr.error(
          err?.error?.message || 'Invalid email or password',
          'Login Failed'
        );
      }
    });
  }
}
