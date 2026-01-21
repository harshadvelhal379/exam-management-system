import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';

import { SuggestionService } from '../../services/suggestion.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-suggestions',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './suggestions.component.html',
  styleUrl: './suggestions.component.scss'
})
export class SuggestionsComponent implements OnInit {

  // ===== DATA =====
  suggestions: any[] = [];

  exams = [
    'SSC-CGL',
    'SSC-CHSL',
    'SSC-MTS',
    'SSC-JE',
    'SSC-GD'
  ];

  // Admin add form
  newSuggestion = {
    examCode: 'SSC-CGL',
    title: '',
    description: '',
    isActive: true
  };

  // User filter
  selectedExam = 'SSC-CGL';

  loading = false;
  isAdmin = false;

  // Pagination
  currentPage = 1;
  pageSize = 5;

  constructor(
    private suggestionService: SuggestionService,
    private toastr: ToastrService,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    this.isAdmin = this.authService.isAdmin();

    if (this.isAdmin) {
      this.loadAdminSuggestions();
    } else {
      this.loadUserSuggestions();
    }
  }

  // ===== LOADERS =====
  loadAdminSuggestions(): void {
    this.suggestionService.getAll().subscribe({
      next: (res: any[]) => {
        this.suggestions = res;
        this.currentPage = 1;
      },
      error: () => {
        this.toastr.error('Failed to load suggestions');
      }
    });
  }


  loadUserSuggestions(): void {
  this.suggestionService.getForUser(this.selectedExam).subscribe({
    next: (res: any[]) => {
      this.suggestions = res;
      this.currentPage = 1;
    },
    error: () => {
      this.toastr.error('Failed to load suggestions');
    }
  });
}


  onExamChange(): void {
    if (!this.isAdmin) {
      this.loadUserSuggestions();
    }
  }

  // ===== ADMIN ACTIONS =====

  addSuggestion(): void {
    if (!this.newSuggestion.title || !this.newSuggestion.description) {
      this.toastr.warning('Title and description are required');
      return;
    }

    this.loading = true;

    this.suggestionService.add(this.newSuggestion).subscribe({
      next: () => {
        this.toastr.success('Suggestion added successfully');
        this.loading = false;

        this.newSuggestion = {
          examCode: this.newSuggestion.examCode,
          title: '',
          description: '',
          isActive: true
        };

        this.loadAdminSuggestions();
      },
      error: () => {
        this.loading = false;
        this.toastr.error('Failed to add suggestion');
      }
    });
  }

  deleteSuggestion(id: number): void {
    if (!this.isAdmin) return;

    this.suggestionService.delete(id).subscribe({
      next: () => {
        this.toastr.success('Suggestion deleted');
        this.loadAdminSuggestions();
      },
      error: () => {
        this.toastr.error('Delete failed');
      }
    });
  }

  // ===== PAGINATION =====

  get paginatedSuggestions(): any[] {
    const start = (this.currentPage - 1) * this.pageSize;
    return this.suggestions.slice(start, start + this.pageSize);
  }

  get totalPages(): number {
    return Math.ceil(this.suggestions.length / this.pageSize);
  }

  nextPage(): void {
    if (this.currentPage < this.totalPages) this.currentPage++;
  }

  prevPage(): void {
    if (this.currentPage > 1) this.currentPage--;
  }
}
