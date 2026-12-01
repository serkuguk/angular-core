import {ChangeDetectionStrategy, Component, computed, inject} from '@angular/core';
import {toSignal} from '@angular/core/rxjs-interop';
import {TranslatePipe, TranslateService} from '@ngx-translate/core';
import {ChartsComponent} from 'springest';

@Component({
  selector: 'charts-example',
  imports: [ChartsComponent, TranslatePipe],
  templateUrl: './charts-example.component.html',
  styleUrl: './charts-example.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ChartsExampleComponent {
  private readonly copy = toSignal(inject(TranslateService).stream('CATALOG'), {initialValue: {}});
  readonly chartData = computed(() => ({
    labels: [this.copy().q1, this.copy().q2, this.copy().q3, this.copy().q4],
    datasets: [
      {label: this.copy().revenue, data: [54, 68, 61, 89], backgroundColor: ['#168699', '#4978b8', '#e7aa44', '#7b719f'], borderColor: ['#fff'], borderWidth: 2},
      {label: this.copy().target, data: [60, 65, 70, 80], backgroundColor: ['#93cbd1', '#a8bedf', '#f0d7a9', '#c4bfd5'], borderColor: ['#fff'], borderWidth: 2},
    ],
  }));
  readonly chartOptions = {maintainAspectRatio: false, plugins: {legend: {labels: {color: '#52657a'}}}, scales: {y: {beginAtZero: true}}};
}
