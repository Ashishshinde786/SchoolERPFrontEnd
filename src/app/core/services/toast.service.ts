import { Injectable, signal } from '@angular/core';
import { Toast } from '../models/models';

@Injectable({ providedIn: 'root' })
export class ToastService {
  toasts = signal<Toast[]>([]);

  show(type: Toast['type'], title: string, message?: string, duration = 4000): void {
    const id = Math.random().toString(36).slice(2);
    this.toasts.update((t) => [...t, { id, type, title, message }]);
    setTimeout(() => this.remove(id), duration);
  }

  success(title: string, message?: string): void {
    this.show('success', title, message);
  }
  error(title: string, message?: string): void {
    this.show('error', title, message, 6000);
  }
  warning(title: string, message?: string): void {
    this.show('warning', title, message);
  }
  info(title: string, message?: string): void {
    this.show('info', title, message);
  }

  remove(id: string): void {
    this.toasts.update((t) => t.filter((toast) => toast.id !== id));
  }
}
