import { Routes } from '@angular/router';
import { TaskListComponent } from './components/task-list.component';
import { TaskFormComponent } from './components/task-form.component';
import { LoginComponent } from './components/login.component';
import { SignupComponent } from './components/signup.component';

export const routes: Routes = [

  // 🔐 Default → Login page
  { path: '', redirectTo: 'login', pathMatch: 'full' },

  // Auth pages
  { path: 'login', component: LoginComponent },
  { path: 'signup', component: SignupComponent },

  // Dashboard (after login)
  { path: 'tasks', component: TaskListComponent },
  { path: 'add', component: TaskFormComponent },
  { path: 'edit/:id', component: TaskFormComponent },

  // Fallback
  { path: '**', redirectTo: 'login' }
];