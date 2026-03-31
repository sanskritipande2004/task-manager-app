import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TaskService, Task } from '../services/task.service';
import { RouterModule } from '@angular/router';
import { Router } from '@angular/router';
@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="dashboard">

<div class="header">
  <h1>📋 Task Dashboard</h1>

  <div class="header-actions">
    <button (click)="loadTasks()">⟳ Refresh</button>
    <button routerLink="/add">+ New Task</button>
    <button class="logout-btn" (click)="logout()">Logout</button>
  </div>
</div>

<div class="task-grid">

  <div class="task-card" *ngFor="let task of tasks; trackBy: trackById">

    <h3>{{ task.title }}</h3>
    <p>{{ task.description }}</p>

    <span class="status" 
          [ngClass]="task.isCompleted ? 'completed' : 'pending'">
      {{ task.isCompleted ? 'Completed' : 'Pending' }}
    </span>

    <div class="actions">
      <button 
        (click)="toggleStatus(task)"
        [ngClass]="task.isCompleted ? 'pending-btn' : 'complete-btn'">
        {{ task.isCompleted ? 'Mark Pending' : 'Mark Complete' }}
      </button>

      <button [routerLink]="['/edit', task.id]">Edit</button>
      <button (click)="deleteTask(task.id)">Delete</button>
    </div>

  </div>

</div>

<!-- 🔔 TOAST -->
<div class="toast" *ngIf="showToast">
  {{ toastMessage }}
</div>

</div>
  `,
  styles: [`
    .dashboard {
  padding: 30px;
  color: #ffffff; /* ✅ FIX: make text visible */
  animation: fadeIn 0.5s ease-in-out;
}

/* Header */
.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 30px;
}
.complete-btn {
  background: #00c853;
  color: white;
}

.pending-btn {
  background: #ff5252;
  color: white;
}
.header h1 {
  color: #ffffff;
  font-weight: 600;
}

/* Button */
.header button {
  background: #ffffff;
  color: #333;
  font-weight: 600;
  border-radius: 8px;
  padding: 10px 16px;
  transition: 0.3s;
}

.header button:hover {
  transform: scale(1.05);
}

/* Grid */
.task-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: 20px;
}

/* Cards */
.task-card {
  background: rgba(255, 255, 255, 0.15); /* lighter */
  padding: 20px;
  border-radius: 12px;
  backdrop-filter: blur(12px);
  transition: 0.3s;
  color: white;
}

.task-card h3 {
  color: #ffffff;
}

.task-card p {
  color: #e0e0e0;
}

/* Hover */
.task-card:hover {
  transform: translateY(-6px);
  background: rgba(255, 255, 255, 0.25);
}

/* Status */
.status {
  display: inline-block;
  margin: 10px 0;
  padding: 6px 12px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 600;
}

.completed {
  background: #00e676;
  color: #003300;
}

.pending {
  background: #ff5252;
  color: white;
}

/* Buttons inside card */
.actions button {
  margin-right: 6px;
  background: #ffffff;
  color: #333;
  font-size: 12px;
  padding: 6px 10px;
  border-radius: 6px;
}

/* Toast */
.toast {
  position: fixed;
  bottom: 20px;
  right: 20px;
  background: #000;
  color: white;
  padding: 12px 16px;
  border-radius: 8px;
}

/* Animation */
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}
.header-actions {
  display: flex;
  gap: 10px;
}

.header-actions button {
  background: #ffffff;
  color: #333;
  font-weight: 600;
  border-radius: 8px;
  padding: 8px 14px;
  cursor: pointer;
  transition: 0.3s;
}

.header-actions button:hover {
  transform: scale(1.05);
}
  `]
})
export class TaskListComponent implements OnInit {

  tasks: Task[] = [];

  showToast = false;
  toastMessage = '';

  constructor(
    private taskService: TaskService,
    private router: Router
  ) {}

  ngOnInit(): void {

    const reload = localStorage.getItem('reloadTasks');
    if (reload === 'true') {
      localStorage.removeItem('reloadTasks');
    }

    this.loadTasks();

    const msg = localStorage.getItem('toast');
    if (msg) {
      this.showSuccess(msg);
      localStorage.removeItem('toast');
    }
  }

  trackById(index: number, task: Task) {
    return task.id;
  }

  loadTasks() {
    this.taskService.getTasks().subscribe({
      next: (data) => {
        this.tasks = data.filter(t => t.title && t.title.trim() !== '');
      },
      error: (err) => console.error(err)
    });
  }

  showSuccess(message: string) {
    this.toastMessage = message;
    this.showToast = true;

    setTimeout(() => {
      this.showToast = false;
    }, 2000);
  }

  deleteTask(id: number) {
    this.taskService.deleteTask(id).subscribe(() => {
      this.loadTasks();
      this.showSuccess('Task deleted successfully ✅');
    });
  }

  toggleStatus(task: Task) {
    const updated = { ...task, isCompleted: !task.isCompleted };

    this.taskService.updateTask(updated).subscribe(() => {
      this.loadTasks();
      this.showSuccess('Task updated successfully ✨');
    });
  }
  logout() {
    localStorage.removeItem('token'); // remove JWT
    this.router.navigate(['/login']); // redirect
  }
}