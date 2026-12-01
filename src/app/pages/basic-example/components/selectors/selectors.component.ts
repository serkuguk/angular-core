import {ChangeDetectionStrategy, Component, computed, inject, signal} from '@angular/core';
import {toSignal} from '@angular/core/rxjs-interop';
import {FormField, form} from '@angular/forms/signals';
import {TranslatePipe, TranslateService} from '@ngx-translate/core';
import {BasicSelectComponent, FormFieldComponent, MultiSelectComponent, SegmentedControlComponent, Value} from 'springest';

@Component({
  selector: 'app-selectors',
  imports: [TranslatePipe, BasicSelectComponent, MultiSelectComponent, FormFieldComponent, FormField, SegmentedControlComponent],
  templateUrl: './selectors.component.html',
  styleUrl: './selectors.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SelectorsComponent {
  private readonly copy = toSignal(inject(TranslateService).stream('CATALOG'), {initialValue: {}});
  readonly optionList = computed(() => [
    {name: this.copy().rome, code: 'RM'}, {name: this.copy().london, code: 'LDN'}, {name: this.copy().paris, code: 'PRS'},
  ]);
  readonly multiSelectOptions = computed(() => [
    {label: this.copy().design, value: 'design'}, {label: this.copy().engineering, value: 'engineering'}, {label: this.copy().research, value: 'research'},
  ]);
  readonly plans = computed(() => [
    {label: this.copy().monthly, value: 'monthly'}, {label: this.copy().yearly, value: 'yearly'},
  ]);
  readonly selectedStacks = signal<Value[]>(['design']);
  readonly plan = signal<Value | null>('monthly');
  readonly form = signal<{createdAt: string | null}>({createdAt: null});
  readonly dropdownForm = form(this.form);
  readonly selectedCity = computed(() => this.optionList().find(option => option.code === this.form().createdAt)?.name);
  readonly selectedTeams = computed(() => this.multiSelectOptions().filter(option => this.selectedStacks().includes(option.value)).map(option => option.label).join(', '));
}
