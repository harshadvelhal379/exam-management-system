import { Component, OnInit, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { CommonModule } from '@angular/common';
import { UserService } from '../../services/user.service';

@Component({
  selector: 'app-settings-dialog',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatDialogModule,
    MatButtonModule
  ],
  templateUrl: './settings-dialog.component.html',
  styleUrl: './settings-dialog.component.scss'
})
export class SettingsDialogComponent implements OnInit {

  private readonly fb = inject(FormBuilder);
  private readonly userService = inject(UserService);
  private readonly dialogRef = inject(MatDialogRef<SettingsDialogComponent>);

  form = this.fb.group({
    username: [''],
    firstname: [''],
    lastname: [''],
    dob: [''],
    address: [''],
    password: [''] // never prefilled
  });

  ngOnInit(): void {
    const storedUser = localStorage.getItem('user');
    if (!storedUser) return;

    const user = JSON.parse(storedUser);

    this.userService.getUserById(user.id).subscribe({
      next: (res) => {
        this.form.patchValue({
          username: res.username,
          firstname: res.firstname,
          lastname: res.lastname,
          dob: res.dob,
          address: res.address
        });
      },
      error: (err) => console.error('Failed to load user', err)
    });
  }

  save(): void {
    if (this.form.invalid) return;

    this.userService.updateProfile(this.form.value).subscribe({
      next: () => {
        this.dialogRef.close(true);
      },
      error: (err) => console.error('Update failed', err)
    });
  }
}
