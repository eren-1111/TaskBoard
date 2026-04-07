import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { TaskService } from '../../services/task';
import { ToastService } from '../../services/toast';
import { Task } from '../../models/task.model';
import { PriorityLabelPipe } from '../../pipes/priority-label-pipe';
import { DateRelativePipe } from '../../pipes/date-relative-pipe';

@Component({
  selector: 'app-task-detail',
  standalone: true,
  imports: [RouterLink, PriorityLabelPipe, DateRelativePipe],
  templateUrl: './task-detail.html',
  styleUrl: './task-detail.css'
})
export class TaskDetailComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private taskService = inject(TaskService);
  private toast = inject(ToastService);

  task = signal<Task | null>(null);
  loading = signal(true);

  statusLabel: Record<string, string> = { todo: 'À faire', 'in-progress': 'En cours', done: 'Terminé' };
  statusClass: Record<string, string> = { todo: 'badge-todo', 'in-progress': 'badge-progress', done: 'badge-done' };

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (!id) { this.router.navigate(['/tasks']); return; }

    this.taskService.getById(+id).subscribe({
      next: t => { this.task.set(t); this.loading.set(false); },
      error: () => { this.toast.error('Tâche introuvable'); this.router.navigate(['/tasks']); }
    });
  }

  delete(): void {
    const t = this.task();
    if (!t) return;
    if (confirm(`Supprimer "${t.title}" ?`)) {
      this.taskService.delete(t.id).subscribe({
        next: () => { this.toast.success('Tâche supprimée'); this.router.navigate(['/tasks']); },
        error: () => this.toast.error('Erreur lors de la suppression')
      });
    }
  }
}