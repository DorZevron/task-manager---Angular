import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { BehaviorSubject, firstValueFrom } from 'rxjs';
import { Task } from '../models/task.model';

@Injectable({
  providedIn: 'root'
})
export class TaskService {

  private http = inject(HttpClient);
  private readonly apiUrl = 'http://localhost:5000/api/task';


  private readonly _tasks$ = new BehaviorSubject<Task[]>([]);
  readonly tasks$ = this._tasks$.asObservable();



  async loadTasks(): Promise<void> {
    try {

      const tasks = await firstValueFrom(this.http.get<Task[]>(this.apiUrl));
      this._tasks$.next(tasks || []);
    } catch (error) {
      console.error('Error loading tasks:', error);
    }
  }


  async getTaskById(id: number): Promise<Task | undefined> {

    try {
      return await firstValueFrom(this.http.get<Task>(`${this.apiUrl}/${id}`));
    } catch (error) {
      console.error('Error fetching task by ID:', error);
      return undefined;
    }
  }


  async createTask(task: Omit<Task, 'id'>): Promise<void> {
    try {

      await firstValueFrom(this.http.post<Task>(this.apiUrl, task));
      await this.loadTasks();
    } catch (error) {
      console.error('Error creating task:', error);
    }
  }


  async updateTask(id: number, task: Task): Promise<void> {
    try {

      await firstValueFrom(this.http.put<Task>(`${this.apiUrl}/${id}`, task));
      await this.loadTasks();
    } catch (error) {
      console.error('Error updating task:', error);
    }
  }

  async deleteTask(id: number): Promise<void> {
    try {

      await firstValueFrom(this.http.delete(`${this.apiUrl}/${id}`));
      await this.loadTasks();
    } catch (error) {
      console.error('Error deleting task:', error);
    }
  }
}
