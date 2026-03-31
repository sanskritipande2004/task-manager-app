import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TaskService, Task } from '../services/task.service';
import { Router, ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-task-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="form-wrapper">

      <div class="form-card">

        <h2>{{ isEditMode ? 'Edit Task' : 'Add Task' }}</h2>

        <form (ngSubmit)="saveTask()">

          <label>Title</label>
          <input [(ngModel)]="task.title" name="title" required />

          <label>Description</label>
          <textarea [(ngModel)]="task.description" name="description"></textarea>

          <button type="submit">
            {{ isEditMode ? 'Update Task' : 'Save Task' }}
          </button>

        </form>

      </div>

    </div>
  `,
  styles: [`
    .form-wrapper {
      height: 100vh;
      display: flex;
      justify-content: center;
      align-items: center;
    }

    /* Card */
    .form-card {
      width: 420px;
      padding: 30px;
      border-radius: 14px;

      background: #1e293b;
      box-shadow: 0 10px 40px rgba(0,0,0,0.4);

      animation: fadeIn 0.4s ease;
    }

    /* Title */
    .form-card h2 {
      margin-bottom: 20px;
      color: #f1f5f9;
      text-align: center;
    }

    /* Labels */
    label {
      font-size: 14px;
      color: #cbd5e1;
      margin-bottom: 5px;
      display: block;
    }

    /* Inputs */
    input, textarea {
      width: 100%;
      padding: 10px;
      margin-bottom: 15px;

      border-radius: 8px;
      border: none;

      background: #0f172a;
      color: #fff;

      outline: none;
    }

    /* Button */
    button {
      width: 100%;
      padding: 12px;

      border-radius: 8px;
      border: none;

      background: #6366f1;
      color: white;

      font-weight: 600;
      cursor: pointer;
      transition: 0.3s;
    }

    button:hover {
      background: #4f46e5;
      transform: translateY(-1px);
    }

    /* Animation */
    @keyframes fadeIn {
      from {
        opacity: 0;
        transform: translateY(15px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }
  `]
})
export class TaskFormComponent implements OnInit {

  task: Task = {
    id: 0,
    title: '',
    description: '',
    isCompleted: false
  };

  isEditMode = false;

  constructor(
    private taskService: TaskService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');

    if (id) {
      this.isEditMode = true;

      this.taskService.getTaskById(Number(id)).subscribe(data => {
        this.task = { ...data };
      });
    }
  }

  saveTask() {

    if (!this.task.title || this.task.title.trim() === '') {
      alert("Title is required");
      return;
    }
  
    if (this.isEditMode) {
      this.taskService.updateTask(this.task).subscribe(() => {
        localStorage.setItem('reloadTasks', 'true');
        this.router.navigate(['/tasks']);
      });
    } else {
      this.taskService.addTask(this.task).subscribe(() => {
        localStorage.setItem('reloadTasks', 'true');
        this.router.navigate(['/tasks']);
      });
    }
  }
}