import {ChangeDetectionStrategy, Component} from '@angular/core';
import {TranslatePipe} from '@ngx-translate/core';

@Component({
    selector: 'app-petal-loader',
    imports: [TranslatePipe],
    templateUrl: './petal-loader.component.html',
    styleUrl: './petal-loader.component.scss',
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class PetalLoaderComponent {
}
