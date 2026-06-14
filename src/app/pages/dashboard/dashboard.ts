import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { HeaderComponent } from '../../layout/header/header';
import { SidebarComponent } from '../../layout/sidebar/sidebar';
import { ToastComponent } from '../../layout/toast/toast';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule, HeaderComponent, SidebarComponent, ToastComponent],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.css'],
})
export class DashboardComponent {
  cards = [
    { title: 'Total Students', count: 1250, icon: '👨‍🎓', color: 'blue' },
    { title: 'Admissions', count: 85, icon: '📝', color: 'green' },
    { title: 'Courses', count: 32, icon: '🎓', color: 'purple' },
    { title: 'Exams', count: 14, icon: '📚', color: 'amber' },
  ];

  quickActions = [
    { label: 'New Admission', icon: '📝', route: '/admission' },
    { label: 'Academic Setup', icon: '🎓', route: '/academic' },
    { label: 'View Students', icon: '👨‍🎓', route: '/students' },
    { label: 'Manage Exams', icon: '📚', route: '/exam' },
    { label: 'Fee Structures', icon: '💰', route: '/fee' },
    { label: 'Master Data', icon: '⚙️', route: '/master' },
  ];
}
