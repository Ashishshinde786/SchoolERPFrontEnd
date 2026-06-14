import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AdmissionService } from '../../core/services/admission.service';
import { ToastService } from '../../core/services/toast.service';
import { ShellComponent } from '../../layout/shell/shell';
import { AdmissionApplication, AdmissionRequest } from '../../core/models/models';

@Component({
  selector: 'app-admission',
  standalone: true,
  imports: [CommonModule, FormsModule, ShellComponent],
  templateUrl: './admission.html',
  styleUrls: ['./admission.css'],
})
export class AdmissionComponent implements OnInit {
  private admissionService = inject(AdmissionService);
  private toast = inject(ToastService);

  admissions = signal<AdmissionApplication[]>([]);

  admissionForm: AdmissionRequest = {
    studentName: '',
    mobile: '',
    email: '',
    gender: '',
    dateOfBirth: '',
    academicYear: '',
  };

  ngOnInit(): void {
    this.loadAdmissions();
  }

  loadAdmissions(): void {
    this.admissionService.getAll().subscribe({
      next: (res) => {
        if (res.success) this.admissions.set(res.data);
      },
      error: () => this.toast.error('Failed to load admissions'),
    });
  }

  applyAdmission(): void {
    if (!this.admissionForm.studentName || !this.admissionForm.mobile) {
      this.toast.warning('Student name and mobile are required');
      return;
    }
    this.admissionService.apply(this.admissionForm).subscribe({
      next: (res) => {
        if (res.success) {
          this.toast.success('Application submitted successfully');
          this.admissions.update((list) => [...list, res.data]);
          this.admissionForm = {
            studentName: '',
            mobile: '',
            email: '',
            gender: '',
            dateOfBirth: '',
            academicYear: '',
          };
        }
      },
      error: () => this.toast.error('Failed to submit application'),
    });
  }

  approve(id: number): void {
    this.admissionService.approve(id).subscribe({
      next: () => {
        this.toast.success('Admission approved');
        this.loadAdmissions();
      },
      error: () => this.toast.error('Approval failed'),
    });
  }

  reject(id: number): void {
    this.admissionService.reject(id).subscribe({
      next: () => {
        this.toast.warning('Admission rejected');
        this.loadAdmissions();
      },
      error: () => this.toast.error('Rejection failed'),
    });
  }
}
