import {ChangeDetectionStrategy, Component, computed, inject, signal} from '@angular/core';
import {toSignal} from '@angular/core/rxjs-interop';
import {FormField, form, minLength, required, submit} from '@angular/forms/signals';
import {TranslatePipe, TranslateService} from '@ngx-translate/core';
import {BasicInputComponent, BasicSelectComponent, ButtonComponent, FilePickerComponent, FormFieldComponent, InputNumberComponent, PasswordInputComponent, TextareaComponent} from 'springest';

@Component({
  selector: 'app-forms',
  imports: [TranslatePipe, FormField, FormFieldComponent, BasicInputComponent, BasicSelectComponent, ButtonComponent, FilePickerComponent, InputNumberComponent, PasswordInputComponent, TextareaComponent],
  templateUrl: './forms.component.html',
  styleUrl: './forms.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FormsComponent {
  readonly copy = toSignal(inject(TranslateService).stream('CATALOG'), {initialValue: {}});
  readonly type = computed(() => [{name: this.copy().person, value: 'PERSON'}, {name: this.copy().legal, value: 'LEGAL'}]);
  readonly model = signal({type: '', name: '', inn: '', lastName: ''});
  readonly form = form(this.model, p => {
    required(p.type);
    required(p.name);
    minLength(p.name, 3);
    required(p.inn, {when: ({valueOf}) => valueOf(p.type) === 'LEGAL'});
    required(p.lastName, {when: ({valueOf}) => valueOf(p.type) !== 'LEGAL'});
  });
  readonly submitted = signal(false);
  readonly saved = signal(false);
  readonly password = signal('');
  readonly quantity = signal<number | null>(2);
  readonly price = signal<number | null>(49.5);
  readonly note = signal('');
  readonly files = signal<File[]>([]);
  readonly formattedQuantity = computed(() => this.quantity() === null
    ? this.copy().none
    : new Intl.NumberFormat(this.copy().locale || 'en-US').format(this.quantity()!));
  readonly formattedPrice = computed(() => this.price() === null
    ? this.copy().none
    : new Intl.NumberFormat(this.copy().locale || 'en-US', {style: 'currency', currency: 'EUR'}).format(this.price()!));
  readonly errors = computed(() => ({required: this.copy().required, minLength: this.copy().minLength}));

  async onSubmit(event: Event): Promise<void> {
    event.preventDefault();
    this.submitted.set(true);
    this.saved.set(false);
    await submit(this.form, async () => {this.saved.set(true);});
  }

  reset(): void {
    this.form().reset({type: '', name: '', inn: '', lastName: ''});
    this.submitted.set(false);
    this.saved.set(false);
    this.password.set('');
    this.quantity.set(2);
    this.price.set(49.5);
    this.note.set('');
    this.files.set([]);
  }
}
