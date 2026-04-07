import { Component, inject, OnInit, computed } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TaskService } from '../../services/task';
import { AuthService } from '../../services/auth';
import { StatsCardComponent } from '../stats-card/stats-card';
import { TaskCardComponent } from '../task-card/task-card';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [RouterLink, StatsCardComponent, TaskCardComponent],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class DashboardComponent implements OnInit {
  taskService = inject(TaskService);
  authService = inject(AuthService);

  recentTasks = computed(() =>
    [...this.taskService.tasks()]
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
      .slice(0, 5)
  );

  ngOnInit(): void {
    this.taskService.loadTasks();
  }
}