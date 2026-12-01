import {ChangeDetectionStrategy, Component, computed, inject, signal} from '@angular/core';
import {FormField, form, required} from '@angular/forms/signals';
import {toSignal} from '@angular/core/rxjs-interop';
import {TranslatePipe, TranslateService} from '@ngx-translate/core';
import {ButtonComponent, CalendarComponent, FormFieldComponent} from 'springest';

@Component({
  selector: 'app-calendar-example',
  imports: [CalendarComponent, FormField, TranslatePipe, FormFieldComponent, ButtonComponent],
  templateUrl: './calendar.html',
  styleUrl: './calendar.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CalendarExampleComponent {
  readonly minDate = new Date(2020, 0, 1);
  readonly maxDate = new Date(2030, 11, 31);
  readonly formModel = signal<{createdAt: Date | null}>({createdAt: null});
  private readonly copy = toSignal(inject(TranslateService).stream('CATALOG'), {initialValue: {}});
  readonly formattedDate = computed(() => {
    const date = this.formModel().createdAt;
    return date ? new Intl.DateTimeFormat(this.copy().locale || 'en-US', {dateStyle: 'medium'}).format(date) : this.copy().none;
  });
  readonly myForm = form(this.formModel, p => required(p.createdAt));
  readonly submitted = signal(false);
  readonly saved = signal(false);
  reset(): void {
    this.myForm().reset({createdAt: null});
    this.submitted.set(false);
    this.saved.set(false);
  }
  submit(): void {
    this.submitted.set(true);
    this.saved.set(this.myForm().valid());
  }
}
