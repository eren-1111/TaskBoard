import { Component, inject, OnInit, signal, computed } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { TaskService } from '../../services/task';
import { TaskCardComponent } from '../task-card/task-card';
import { TaskStatus, TaskPriority } from '../../models/task.model';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [RouterLink, FormsModule, TaskCardComponent],
  templateUrl: './task-list.html',
  styleUrl: './task-list.css'
})
export class TaskListComponent implements OnInit {
  taskService = inject(TaskService);

  search = signal('');
  filterStatus = signal<TaskStatus | 'all'>('all');
  filterPriority = signal<TaskPriority | 'all'>('all');
  sortBy = signal<'date' | 'priority' | 'title'>('date');

  priorityOrder: Record<string, number> = { high: 0, medium: 1, low: 2 };

  filteredTasks = computed(() => {
    let tasks = this.taskService.tasks();
    const s = this.search().toLowerCase();
    const status = this.filterStatus();
    const priority = this.filterPriority();

    if (s) tasks = tasks.filter(t => t.title.toLowerCase().includes(s) || t.description.toLowerCase().includes(s));
    if (status !== 'all') tasks = tasks.filter(t => t.status === status);
    if (priority !== 'all') tasks = tasks.filter(t => t.priority === priority);

    return [...tasks].sort((a, b) => {
      switch (this.sortBy()) {
        case 'title': return a.title.localeCompare(b.title);
        case 'priority': return this.priorityOrder[a.priority] - this.priorityOrder[b.priority];
        default: return b.createdAt.localeCompare(a.createdAt);
      }
    });
  });

  ngOnInit(): void {
    this.taskService.loadTasks();
  }

  setSearch(v: string): void { this.search.set(v); }
  setStatus(v: string): void { this.filterStatus.set(v as TaskStatus | 'all'); }
  setPriority(v: string): void { this.filterPriority.set(v as TaskPriority | 'all'); }
  setSort(v: string): void { this.sortBy.set(v as 'date' | 'priority' | 'title'); }
  resetFilters(): void { this.search.set(''); this.filterStatus.set('all'); this.filterPriority.set('all'); this.sortBy.set('date'); }
}