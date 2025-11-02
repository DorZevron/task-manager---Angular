import { Routes } from '@angular/router';
import { TaskFormComponent } from './components/task-form/task-form.component';
import { TaskListComponent } from './components/task-list/task-list.component';

export const routes: Routes = [
    { path: '', redirectTo: 'tasks', pathMatch: 'full' },
    { path: 'tasks', component: TaskListComponent, title: 'רשימת משימות' },
    { path: 'tasks/new', component: TaskFormComponent, title: 'משימה חדשה' },
    { path: 'tasks/:id/edit', component: TaskFormComponent, title: 'עריכת משימה' },
    { path: '**', redirectTo: 'tasks' }
];
