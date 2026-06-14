import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { FeeService } from '../../core/services/fee.service';
import { ToastService } from '../../core/services/toast.service';
import { ShellComponent } from '../../layout/shell/shell';
import { FeeStructure, FeeStructureRequest } from '../../core/models/models';

@Component({
  selector: 'app-fee',
  standalone: true,
  imports: [CommonModule, FormsModule, ShellComponent],
  templateUrl: './fee.html',
  styleUrls: ['./fee.css'],
})
export class FeeComponent implements OnInit {
  private feeService = inject(FeeService);
  private toast = inject(ToastService);

  feeStructures = signal<FeeStructure[]>([]);
  feeForm: FeeStructureRequest = { feeCode: '', feeName: '', amount: 0, feeType: '' };

  ngOnInit(): void {
    this.feeService.getAllFeeStructures().subscribe({
      next: (res) => {
        if (res.success) this.feeStructures.set(res.data);
      },
      error: () => this.toast.error('Failed to load fee structures'),
    });
  }

  saveFee(): void {
    if (!this.feeForm.feeCode || !this.feeForm.feeName) {
      this.toast.warning('Fee code and name are required');
      return;
    }
    this.feeService.createFeeStructure(this.feeForm).subscribe({
      next: (res) => {
        if (res.success) {
          this.toast.success('Fee structure created');
          this.feeStructures.update((list) => [...list, res.data]);
          this.feeForm = { feeCode: '', feeName: '', amount: 0, feeType: '' };
        }
      },
      error: () => this.toast.error('Unable to create fee structure'),
    });
  }
}
