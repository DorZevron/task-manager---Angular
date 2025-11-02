import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TaskService } from '../../core/services/task.service';
import { Task } from '../../core/models/task.model';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './task-list.component.html',
  styleUrl: './task-list.component.scss'
})
export class TaskListComponent {

  private taskService = inject(TaskService);
  tasks: Task[] = [];




  async ngOnInit(): Promise<void> {
    await this.taskService.loadTasks();
    this.taskService.tasks$.subscribe(tasks => this.tasks = tasks);
  }


  // Track By function for ngFor
  trackById(_: number, t: Task) {
    return t.id;
  }


  async handleDeleteTask(id: number): Promise<void> {
    if (confirm('האם אתה בטוח שברצונך למחוק משימה זו?')) {
      await this.taskService.deleteTask(id);
    }
  }
}
