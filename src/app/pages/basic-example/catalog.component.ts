import {ChangeDetectionStrategy, Component} from '@angular/core';
import {RouterLink, RouterLinkActive, RouterOutlet} from '@angular/router';
import {TranslatePipe} from '@ngx-translate/core';
import {ToastComponent} from 'springest';
import {catalogSections} from '@pages/basic-example/config/catalog';

@Component({
  selector: 'app-catalog',
  imports: [RouterLink, RouterLinkActive, RouterOutlet, TranslatePipe, ToastComponent],
  templateUrl: './catalog.component.html',
  styleUrl: './catalog.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CatalogComponent {
  readonly sections = catalogSections;
}
