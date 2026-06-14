import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ExamService } from '../../core/services/exam.service';
import { ToastService } from '../../core/services/toast.service';
import { ShellComponent } from '../../layout/shell/shell';
import { Exam, ExamRequest } from '../../core/models/models';

@Component({
  selector: 'app-exam',
  standalone: true,
  imports: [CommonModule, FormsModule, ShellComponent],
  templateUrl: './exam.html',
  styleUrls: ['./exam.css'],
})
export class ExamComponent implements OnInit {
  private examService = inject(ExamService);
  private toast = inject(ToastService);

  exams = signal<Exam[]>([]);
  examForm: ExamRequest = {
    examCode: '',
    examName: '',
    examType: '',
    academicYear: '',
    totalMarks: 100,
    passingMarks: 35,
  };

  ngOnInit(): void {
    this.examService.getAllExams().subscribe({
      next: (res) => {
        if (res.success) this.exams.set(res.data);
      },
      error: () => this.toast.error('Failed to load exams'),
    });
  }

  saveExam(): void {
    if (!this.examForm.examCode || !this.examForm.examName) {
      this.toast.warning('Exam code and name are required');
      return;
    }
    this.examService.createExam(this.examForm).subscribe({
      next: (res) => {
        if (res.success) {
          this.toast.success('Exam created successfully');
          this.exams.update((list) => [...list, res.data]);
          this.examForm = {
            examCode: '',
            examName: '',
            examType: '',
            academicYear: '',
            totalMarks: 100,
            passingMarks: 35,
          };
        }
      },
      error: () => this.toast.error('Unable to create exam'),
    });
  }
}
