import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MasterService } from '../../core/services/master.service';
import { ToastService } from '../../core/services/toast.service';
import { ShellComponent } from '../../layout/shell/shell';
import {
  MasterType,
  MasterTypeRequest,
  MasterData,
  MasterDataRequest,
} from '../../core/models/models';

@Component({
  selector: 'app-master',
  standalone: true,
  imports: [CommonModule, FormsModule, ShellComponent],
  templateUrl: './master.html',
  styleUrls: ['./master.css'],
})
export class MasterComponent implements OnInit {
  private masterService = inject(MasterService);
  private toast = inject(ToastService);

  masterTypes = signal<MasterType[]>([]);
  masterData = signal<MasterData[]>([]);
  selectedTypeId = 0;

  typeForm: MasterTypeRequest = { code: '', name: '' };
  dataForm: MasterDataRequest = { code: '', value: '', masterTypeId: 0 };

  ngOnInit(): void {
    this.masterService.getMasterTypes().subscribe({
      next: (res) => {
        if (res.success) this.masterTypes.set(res.data);
      },
      error: () => this.toast.error('Unable to load master types'),
    });
  }

  saveMasterType(): void {
    if (!this.typeForm.code || !this.typeForm.name) {
      this.toast.warning('Code and name are required');
      return;
    }
    this.masterService.createMasterType(this.typeForm).subscribe({
      next: (res) => {
        if (res.success) {
          this.toast.success('Master type created');
          this.masterTypes.update((list) => [...list, res.data]);
          this.typeForm = { code: '', name: '' };
        }
      },
      error: () => this.toast.error('Failed to create master type'),
    });
  }

  loadMasterData(typeId: number): void {
    this.selectedTypeId = typeId;
    this.masterService.getMasterDataByType(typeId).subscribe({
      next: (res) => {
        if (res.success) this.masterData.set(res.data);
      },
      error: () => this.toast.error('Failed to load master data'),
    });
  }

  saveMasterData(): void {
    if (!this.dataForm.code || !this.dataForm.value || !this.dataForm.masterTypeId) {
      this.toast.warning('All fields are required');
      return;
    }
    this.masterService.createMasterData(this.dataForm).subscribe({
      next: (res) => {
        if (res.success) {
          this.toast.success('Master data created');
          this.masterData.update((list) => [...list, res.data]);
          this.dataForm = { code: '', value: '', masterTypeId: 0 };
        }
      },
      error: () => this.toast.error('Unable to save master data'),
    });
  }
}
