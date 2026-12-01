import {ChangeDetectionStrategy, Component, signal} from '@angular/core';
import {TranslatePipe} from '@ngx-translate/core';
import {ButtonComponent, CheckboxComponent, ToggleComponent} from 'springest';

@Component({
  selector: 'show-button',
  imports: [TranslatePipe, ButtonComponent, CheckboxComponent, ToggleComponent],
  templateUrl: './buttons.component.html',
  styleUrl: './buttons.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ButtonsComponent {
  readonly clicks = signal(0);
  readonly checked = signal(false);
  readonly enabled = signal(true);
  readonly loading = signal(false);
}
