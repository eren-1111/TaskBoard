import { Component, inject, OnInit, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { TaskService } from '../../services/task';
import { ToastService } from '../../services/toast';

@Component({
  selector: 'app-task-form',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './task-form.html',
  styleUrl: './task-form.css'
})
export class TaskFormComponent implements OnInit {
  private fb = inject(FormBuilder);
  private taskService = inject(TaskService);
  private toast = inject(ToastService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  isEdit = signal(false);
  taskId = signal<number | null>(null);
  loading = signal(false);
  submitting = signal(false);

  form = this.fb.group({
    title: ['', [Validators.required, Validators.minLength(3)]],
    description: [''],
    status: ['todo', Validators.required],
    priority: ['medium', Validators.required],
    dueDate: ['', Validators.required]
  });

  get title() { return this.form.get('title'); }
  get dueDate() { return this.form.get('dueDate'); }

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEdit.set(true);
      this.taskId.set(+id);
      this.loading.set(true);
      this.taskService.getById(+id).subscribe({
        next: task => {
          this.form.patchValue(task);
          this.loading.set(false);
        },
        error: () => {
          this.toast.error('Tâche introuvable');
          this.router.navigate(['/tasks']);
        }
      });
    }
  }

  submit(): void {
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    this.submitting.set(true);
    const val = this.form.value as any;

    if (this.isEdit()) {
      this.taskService.update(this.taskId()!, val).subscribe({
        next: () => { this.toast.success('Tâche mise à jour !'); this.router.navigate(['/tasks']); },
        error: () => { this.toast.error('Erreur lors de la mise à jour'); this.submitting.set(false); }
      });
    } else {
      this.taskService.create(val).subscribe({
        next: () => { this.toast.success('Tâche créée !'); this.router.navigate(['/tasks']); },
        error: () => { this.toast.error('Erreur lors de la création'); this.submitting.set(false); }
      });
    }
  }

  canDeactivate(): boolean {
    if (this.form.dirty && !this.submitting()) {
      return confirm('Des modifications non sauvegardées seront perdues. Continuer ?');
    }
    return true;
  }
}