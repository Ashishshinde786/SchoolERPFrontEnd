import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AcademicService } from '../../core/services/academic.service';
import { ToastService } from '../../core/services/toast.service';
import { ShellComponent } from '../../layout/shell/shell';
import {
  Course,
  CourseRequest,
  AcademicClass,
  ClassRequest,
  Section,
  SectionRequest,
  Subject,
  SubjectRequest,
  AcademicYear,
  AcademicYearRequest,
} from '../../core/models/models';

@Component({
  selector: 'app-academic',
  standalone: true,
  imports: [CommonModule, FormsModule, ShellComponent],
  templateUrl: './academic.html',
  styleUrls: ['./academic.css'],
})
export class AcademicComponent implements OnInit {
  private service = inject(AcademicService);
  private toast = inject(ToastService);

  activeTab = signal('courses');

  years = signal<AcademicYear[]>([]);
  courses = signal<Course[]>([]);
  classes = signal<AcademicClass[]>([]);
  sections = signal<Section[]>([]);
  subjects = signal<Subject[]>([]);

  tabs = [
    { key: 'years', label: 'Academic Years', icon: '📅' },
    { key: 'courses', label: 'Courses', icon: '🎓' },
    { key: 'classes', label: 'Classes', icon: '🏫' },
    { key: 'sections', label: 'Sections', icon: '🚪' },
    { key: 'subjects', label: 'Subjects', icon: '📚' },
  ];

  yearForm: AcademicYearRequest = { name: '', isCurrent: false };
  courseForm: CourseRequest = { courseCode: '', courseName: '', courseType: '' };
  classForm: ClassRequest = { className: '', courseId: 0 };
  sectionForm: SectionRequest = { sectionName: '', classId: 0 };
  subjectForm: SubjectRequest = { subjectCode: '', subjectName: '', classId: 0 };

  ngOnInit(): void {
    this.service.getYears().subscribe((r) => {
      if (r.success) this.years.set(r.data);
    });
    this.service.getCourses().subscribe((r) => {
      if (r.success) this.courses.set(r.data);
    });
    this.service.getClasses().subscribe((r) => {
      if (r.success) this.classes.set(r.data);
    });
    this.service.getSections().subscribe((r) => {
      if (r.success) this.sections.set(r.data);
    });
    this.service.getSubjects().subscribe((r) => {
      if (r.success) this.subjects.set(r.data);
    });
  }

  createYear(): void {
    if (!this.yearForm.name.trim()) {
      this.toast.warning('Year name is required');
      return;
    }
    this.service.createYear(this.yearForm).subscribe({
      next: (r) => {
        if (r.success) {
          this.toast.success('Academic year created');
          this.years.update((y) => [...y, r.data]);
          this.yearForm = { name: '', isCurrent: false };
        }
      },
      error: () => this.toast.error('Failed to create academic year'),
    });
  }

  createCourse(): void {
    if (!this.courseForm.courseCode || !this.courseForm.courseName) {
      this.toast.warning('Code and name are required');
      return;
    }
    this.service.createCourse(this.courseForm).subscribe({
      next: (r) => {
        if (r.success) {
          this.toast.success('Course created');
          this.courses.update((c) => [...c, r.data]);
          this.courseForm = { courseCode: '', courseName: '', courseType: '' };
        }
      },
      error: () => this.toast.error('Failed to create course'),
    });
  }

  createClass(): void {
    if (!this.classForm.className) {
      this.toast.warning('Class name is required');
      return;
    }
    this.service.createClass(this.classForm).subscribe({
      next: (r) => {
        if (r.success) {
          this.toast.success('Class created');
          this.classes.update((c) => [...c, r.data]);
          this.classForm = { className: '', courseId: 0 };
        }
      },
      error: () => this.toast.error('Failed to create class'),
    });
  }

  createSection(): void {
    if (!this.sectionForm.sectionName) {
      this.toast.warning('Section name is required');
      return;
    }
    this.service.createSection(this.sectionForm).subscribe({
      next: (r) => {
        if (r.success) {
          this.toast.success('Section created');
          this.sections.update((s) => [...s, r.data]);
          this.sectionForm = { sectionName: '', classId: 0 };
        }
      },
      error: () => this.toast.error('Failed to create section'),
    });
  }

  createSubject(): void {
    if (!this.subjectForm.subjectCode || !this.subjectForm.subjectName) {
      this.toast.warning('Code and name are required');
      return;
    }
    this.service.createSubject(this.subjectForm).subscribe({
      next: (r) => {
        if (r.success) {
          this.toast.success('Subject created');
          this.subjects.update((s) => [...s, r.data]);
          this.subjectForm = { subjectCode: '', subjectName: '', classId: 0 };
        }
      },
      error: () => this.toast.error('Failed to create subject'),
    });
  }
}
