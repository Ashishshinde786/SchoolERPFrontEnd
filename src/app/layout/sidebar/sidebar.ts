import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './sidebar.html',
  styleUrls: ['./sidebar.css'],
})
export class SidebarComponent {
  menus = [
    { title: 'Dashboard', icon: '🏠', route: '/dashboard' },
    { title: 'Academic', icon: '🎓', route: '/academic' },
    { title: 'Admission', icon: '📝', route: '/admission' },
    { title: 'Students', icon: '👨‍🎓', route: '/students' },
    { title: 'Fee', icon: '💰', route: '/fee' },
    { title: 'Exam', icon: '📚', route: '/exam' },
    { title: 'Master', icon: '⚙️', route: '/master' },
  ];
}
