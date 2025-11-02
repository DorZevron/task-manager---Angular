import { CommonModule } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { TaskService } from '../../core/services/task.service';
import { Task, Priority, Status } from '../../core/models/task.model';

@Component({
  selector: 'app-task-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './task-form.component.html',
  styleUrl: './task-form.component.scss'
})
export class TaskFormComponent {


  private fb = inject(FormBuilder);
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private taskService = inject(TaskService);


  private id = signal<number | null>(null);
  readonly isEdit = computed(() => this.id() !== null);


  priorities: Priority[] = ['נמוכה', 'בינונית', 'גבוהה'];
  statuses: Status[] = ['ממתינה', 'בתהליך', 'הושלמה'];

  taskForm = this.fb.group({
    title: ['', Validators.required],
    description: [''],
    priority: <Priority>'בינונית',
    dueDate: ['', Validators.required],
    status: <Status>'ממתינה'
  });


  async ngOnInit(): Promise<void> {
    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      const idNum = Number(idParam);
      this.id.set(idNum);
      const task = await this.taskService.getTaskById(idNum);
      if (task) {
        this.taskForm.setValue({
          title: task.title,
          description: task.description ?? '',
          priority: task.priority,
          dueDate: task.dueDate,
          status: task.status
        });
      } else {
        alert('משימה לא נמצאה!');
        this.router.navigate(['/tasks']);
      }
    }
  }


  async handleSubmit(): Promise<void> {

    if (this.taskForm.invalid) {
      this.taskForm.markAllAsTouched();
      return;
    }

    const val = this.taskForm.getRawValue();

    if (this.isEdit()) {
      await this.taskService.updateTask(this.id()!, { id: this.id()!, ...val } as Task);
      await this.router.navigate(['/tasks']);
    } else {
      await this.taskService.createTask(val as Omit<Task, 'id'>);

      this.taskForm.reset({
        title: '',
        description: '',
        priority: 'בינונית',
        dueDate: '',
        status: 'ממתינה'
      });
      alert('המשימה נוצרה בהצלחה!');

      await this.router.navigate(['/tasks']);
    }
  }


}