import { Routes } from '@angular/router';
import { LoginComponent } from './pages/login/login';
import { DashboardComponent } from './pages/dashboard/dashboard';
import { AcademicComponent } from './pages/academic/academic';
import { AdmissionComponent } from './pages/admission/admission';
import { StudentsComponent } from './pages/students/students';
import { FeeComponent } from './pages/fee/fee';
import { ExamComponent } from './pages/exam/exam';
import { MasterComponent } from './pages/master/master';
import { authGuard, guestGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent, canActivate: [guestGuard] },
  { path: 'dashboard', component: DashboardComponent, canActivate: [authGuard] },
  { path: 'academic', component: AcademicComponent, canActivate: [authGuard] },
  { path: 'admission', component: AdmissionComponent, canActivate: [authGuard] },
  { path: 'students', component: StudentsComponent, canActivate: [authGuard] },
  { path: 'fee', component: FeeComponent, canActivate: [authGuard] },
  { path: 'exam', component: ExamComponent, canActivate: [authGuard] },
  { path: 'master', component: MasterComponent, canActivate: [authGuard] },
  { path: '**', redirectTo: 'login' },
];
