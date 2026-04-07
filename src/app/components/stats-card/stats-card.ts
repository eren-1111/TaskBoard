import { Component, input, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'app-stats-card',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './stats-card.html',
  styleUrl: './stats-card.css'
})
export class StatsCardComponent {
  count = input.required<number>();
  label = input.required<string>();
  icon = input<string>('📋');
  color = input<'purple' | 'cyan' | 'yellow' | 'red'>('purple');
}