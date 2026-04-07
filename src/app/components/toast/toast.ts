import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ToastService } from '../../services/toast';

@Component({
  selector: 'app-toast',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './toast.html',
  styleUrl: './toast.css'
})
export class ToastComponent {
  // Injecti le service
  private toastService = inject(ToastService);
  
  // N-akhdo l-Signal dyal les toasts
  // Dabba "toasts" machi Observable, walakin Signal
  toasts = this.toastService.toasts;

  remove(id: number) {
    this.toastService.remove(id);
  }
}