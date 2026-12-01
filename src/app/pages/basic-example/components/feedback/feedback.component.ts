import {ChangeDetectionStrategy, Component, inject, signal} from '@angular/core';
import {TranslatePipe, TranslateService} from '@ngx-translate/core';
import {ButtonComponent, ConfirmationService, ConfirmPopup, DialogComponent, Popover, ProgressSpinner, ToastService, ToastVariant, Tooltip} from 'springest';

@Component({
  selector: 'app-feedback',
  imports: [TranslatePipe, ButtonComponent, DialogComponent, ProgressSpinner, Tooltip, Popover, ConfirmPopup],
  providers: [ConfirmationService],
  templateUrl: './feedback.component.html',
  styleUrl: './feedback.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FeedbackComponent {
  private readonly translate = inject(TranslateService);
  private readonly toast = inject(ToastService);
  private readonly confirmation = inject(ConfirmationService);
  readonly visible = signal(false);
  readonly result = signal('CATALOG.noAction');
  readonly variants: ToastVariant[] = ['correct', 'info', 'warn', 'error'];
  notify(variant: ToastVariant): void {
    this.toast.mostrarToast(this.translate.instant('CATALOG.toast.' + variant), this.translate.instant('CATALOG.toastCopy'), variant);
  }
  apply(): void {
    this.visible.set(false);
    this.result.set('CATALOG.applied');
  }
  confirm(event: MouseEvent): void {
    this.confirmation.confirm({
      target: event.currentTarget as HTMLElement,
      message: this.translate.instant('CATALOG.confirmCopy'),
      acceptLabel: this.translate.instant('CATALOG.apply'),
      rejectLabel: this.translate.instant('CATALOG.cancel'),
      accept: () => this.apply(),
      reject: () => this.result.set('CATALOG.cancelled'),
    });
  }
}
