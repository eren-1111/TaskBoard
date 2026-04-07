import { Component, input, output, inject, ChangeDetectionStrategy } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Task, TaskStatus } from '../../models/task.model';
import { TaskService } from '../../services/task';
import { ToastService } from '../../services/toast';
import { PriorityLabelPipe } from '../../pipes/priority-label-pipe';
import { DateRelativePipe } from '../../pipes/date-relative-pipe';

@Component({
  selector: 'app-task-card',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, PriorityLabelPipe, DateRelativePipe],
  templateUrl: './task-card.html',
  styleUrl: './task-card.css'
})
export class TaskCardComponent {
  task = input.required<Task>();
  deleted = output<number>();

  private taskService = inject(TaskService);
  private toast = inject(ToastService);

  isOverdue(): boolean {
    const t = this.task();
    if (t.status === 'done' || !t.dueDate) return false;
    return new Date(t.dueDate) < new Date();
  }

  changeStatus(status: TaskStatus): void {
    this.taskService.updateStatus(this.task().id, status).subscribe({
      next: () => this.toast.success('Statut mis à jour'),
      error: () => this.toast.error('Erreur lors de la mise à jour')
    });
  }

  confirmDelete(): void {
    if (confirm(`Supprimer "${this.task().title}" ?`)) {
      this.taskService.delete(this.task().id).subscribe({
        next: () => {
          this.toast.success('Tâche supprimée');
          this.deleted.emit(this.task().id);
        },
        error: () => this.toast.error('Erreur lors de la suppression')
      });
    }
  }

  statusLabel(s: TaskStatus): string {
    return { todo: 'À faire', 'in-progress': 'En cours', done: 'Terminé' }[s];
  }

  statusClass(s: TaskStatus): string {
    return { todo: 'badge-todo', 'in-progress': 'badge-progress', done: 'badge-done' }[s];
  }
}