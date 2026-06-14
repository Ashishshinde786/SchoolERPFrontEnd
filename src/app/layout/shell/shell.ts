import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HeaderComponent } from '../header/header';
import { SidebarComponent } from '../sidebar/sidebar';
import { ToastComponent } from '../toast/toast';

@Component({
  selector: 'app-shell',
  standalone: true,
  imports: [CommonModule, HeaderComponent, SidebarComponent, ToastComponent],
  templateUrl: './shell.html',
  styleUrls: ['./shell.css'],
})
export class ShellComponent {}
