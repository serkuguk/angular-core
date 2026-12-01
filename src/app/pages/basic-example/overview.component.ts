import {ChangeDetectionStrategy, Component, signal} from '@angular/core';
import {RouterLink} from '@angular/router';
import {TranslatePipe} from '@ngx-translate/core';
import {AvatarComponent, ButtonComponent, ToggleComponent} from 'springest';
import {catalogSections} from '@pages/basic-example/config/catalog';

@Component({
  selector: 'app-catalog-overview',
  imports: [RouterLink, TranslatePipe, AvatarComponent, ButtonComponent, ToggleComponent],
  templateUrl: './overview.component.html',
  styleUrl: './overview.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class OverviewComponent {
  readonly sections = catalogSections;
  readonly enabled = signal(true);
  readonly clicks = signal(0);
}
