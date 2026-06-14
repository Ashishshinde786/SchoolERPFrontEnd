import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AdmissionService } from '../../core/services/admission.service';
import { ToastService } from '../../core/services/toast.service';
import { ShellComponent } from '../../layout/shell/shell';
import { Student } from '../../core/models/models';

@Component({
  selector: 'app-students',
  standalone: true,
  imports: [CommonModule, ShellComponent],
  templateUrl: './students.html',
  styleUrls: ['./students.css'],
})
export class StudentsComponent implements OnInit {
  private admissionService = inject(AdmissionService);
  private toast = inject(ToastService);

  students = signal<Student[]>([]);

  ngOnInit(): void {
    this.admissionService.getAllStudents().subscribe({
      next: (res) => {
        if (res.success) this.students.set(res.data);
      },
      error: () => this.toast.error('Unable to load students'),
    });
  }
}
