import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Chart, ChartConfiguration } from 'chart.js/auto';
import { MatTabsModule } from '@angular/material/tabs';

import { SyllabusService } from '../../services/syllabus.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-syllabus-tracker',
  standalone: true,
  imports: [CommonModule, FormsModule, MatTabsModule],
  templateUrl: './syllabus-tracker.component.html',
  styleUrl: './syllabus-tracker.component.scss'
})
export class SyllabusTrackerComponent implements OnInit {

  /* =====================
     STATE
  ===================== */
  isAdmin = false;
  loading = false;

  exams = ['SSC-CGL', 'SSC-CHSL', 'SSC-MTS', 'SSC-JE', 'SSC-GD'];
  selectedExam = 'SSC-CGL';

  syllabus: any[] = [];
  activeSubjectIndex = 0;

  /* Grouped syllabus (✅ SINGLE definition) */
  groupedSyllabus: { [subject: string]: any[] } = {};
  subjects: string[] = [];

  /* Admin form */
  newChapter = {
    subject: '',
    chapter: '',
    orderIndex: 1
  };

  /* User progress */
  progress = {
    total: 0,
    completed: 0,
    percentage: 0
  };

  chart?: Chart;

  constructor(
    private readonly syllabusService: SyllabusService,
    private readonly authService: AuthService
  ) {}

  /* =====================
     INIT
  ===================== */
  ngOnInit(): void {
    this.isAdmin = this.authService.isAdmin();
    console.log('Is Admin:', this.isAdmin);

    this.loadSyllabus();
    this.loadProgress();
  }

  /* =====================
     COMMON
  ===================== */
  onExamChange(): void {
    this.loadSyllabus();
    this.loadProgress();
  }

  loadSyllabus(): void {
    this.syllabusService.getByExam(this.selectedExam).subscribe(res => {
      this.syllabus = res;
      this.groupBySubject(); // ✅ IMPORTANT
    });
  }

  groupBySubject(): void {
    this.groupedSyllabus = {};
    this.subjects = [];

    for (const item of this.syllabus) {
      if (!this.groupedSyllabus[item.subject]) {
        this.groupedSyllabus[item.subject] = [];
        this.subjects.push(item.subject);
      }
      this.groupedSyllabus[item.subject].push(item);
    }
  }

  /* =====================
     ADMIN ACTIONS
  ===================== */
  addChapter(): void {
    if (!this.newChapter.subject || !this.newChapter.chapter) return;

    this.loading = true;

    const payload = {
      examCode: this.selectedExam, // ✅ FIXED
      subject: this.newChapter.subject,
      chapter: this.newChapter.chapter,
      orderIndex: this.newChapter.orderIndex
    };

    this.syllabusService.create(payload).subscribe({
      next: () => {
        this.loading = false;
        this.newChapter = { subject: '', chapter: '', orderIndex: 1 };
        this.loadSyllabus();
      },
      error: () => {
        this.loading = false;
      }
    });
  }
deleteChapter(id: number): void {
  const currentIndex = this.activeSubjectIndex;

  this.syllabusService.delete(id).subscribe(() => {
    this.loadSyllabus();

    // restore tab after reload
    setTimeout(() => {
      this.activeSubjectIndex = currentIndex;
    });
  });
}


  /* =====================
     USER ACTIONS
  ===================== */
  toggleChapter(syllabusId: number): void {
    this.syllabusService.toggleChapter(syllabusId).subscribe(() => {
      this.loadSyllabus();
      this.loadProgress();
    });
  }

  loadProgress(): void {
    this.syllabusService.getProgress(this.selectedExam).subscribe(res => {
      this.progress = res;
      this.renderChart();
    });
  }

  /* =====================
     PIE CHART
  ===================== */
  renderChart(): void {
    const data: ChartConfiguration<'pie'>['data'] = {
      labels: ['Completed', 'Remaining'],
      datasets: [
        {
          data: [
            this.progress.completed,
            this.progress.total - this.progress.completed
          ],
          backgroundColor: ['#22c55e', '#e5e7eb']
        }
      ]
    };

    if (this.chart) {
      this.chart.data = data;
      this.chart.update();
      return;
    }

    this.chart = new Chart('progressChart', {
      type: 'pie',
      data
    });
  }
}
