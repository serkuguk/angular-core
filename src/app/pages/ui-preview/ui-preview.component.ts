import {ChangeDetectionStrategy, Component, inject, signal} from '@angular/core';
import {JsonPipe} from '@angular/common';
import {FormField, form, required} from '@angular/forms/signals';
import {
  FormFieldComponent, BasicInputComponent, InputNumberComponent, BasicSelectComponent, MultiSelectComponent,
  CheckboxComponent, ToggleComponent, PasswordInputComponent, TextareaComponent, CalendarComponent,
  FilePickerComponent, SegmentedControlComponent, ButtonComponent, DialogComponent, ToastComponent,
  TableComponent, ChartsComponent, AvatarComponent, PaginationComponent, StepperControlComponent,
  StepperStepDirective, Accordion, AccordionPanel, AccordionHeader, AccordionContent, Tooltip, Popover,
  ProgressSpinner, ConfirmPopup, ConfirmationService, ToastService, Value, TableColumn, StepConfig, ChartData
} from 'springest';
import {PetalLoaderComponent} from '@shared/components';

@Component({
  selector: 'app-ui-preview',
  imports: [JsonPipe, FormField, FormFieldComponent, BasicInputComponent, InputNumberComponent,
    BasicSelectComponent, MultiSelectComponent, CheckboxComponent, ToggleComponent,
    PasswordInputComponent, TextareaComponent, CalendarComponent, FilePickerComponent,
    SegmentedControlComponent, ButtonComponent, DialogComponent, ToastComponent,
    TableComponent, ChartsComponent, AvatarComponent, PaginationComponent,
    StepperControlComponent, StepperStepDirective, Accordion, AccordionPanel,
    AccordionHeader, AccordionContent, Tooltip, Popover, ProgressSpinner, ConfirmPopup, PetalLoaderComponent],
  providers: [ConfirmationService],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [`
    :host { display: block; max-width: 1200px; margin: 0 auto; padding: 1rem; }
    h1 { font-size: clamp(1.5rem, 4vw, 2.25rem); }
    h2 { margin-block: 0 1rem; font-size: 1.25rem; }
    section { margin-block: 1.5rem; padding: 1rem; border: 1px solid var(--p-content-border-color, #d1d5db); border-radius: .75rem; }
    .fields { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 250px), 1fr)); gap: 1.5rem; align-items: start; }
    .actions, .display { display: flex; flex-wrap: wrap; gap: .75rem; align-items: center; }
    pre { max-height: 250px; overflow: auto; padding: 1rem; background: var(--p-content-hover-background, #f3f4f6); border-radius: .5rem; }
    button { cursor: pointer; }
    .chart { max-width: 300px; margin: 1rem auto; }
  `],
  template: `
    <h1>springest 0.4.0 · OptimusUI 2</h1>
    <p>Vista previa del paquete local. Los ejemplos usan datos de demostración y no necesitan iniciar sesión.</p>
    <h2>Signal Forms</h2>
    <app-toast />
    <section class="fields">
      <app-form-field [field]="fields.name" label="Name" [showLabel]="true" [submitted]="submitted()">
        <app-basic-input [formField]="fields.name" />
      </app-form-field>
      <app-input-number #amount label="Amount" [formField]="fields.amount" />
      <app-basic-select ariaLabel="Selection" [items]="items" optionLabel="label" optionValue="value" [formField]="fields.choice" />
      <app-multi-select ariaLabel="Multiple" [items]="items" [formField]="fields.many" />
      <app-toggle #toggle label="Enabled" [formField]="fields.enabled" />
      <app-checkbox label="Accept" [formField]="fields.accept" />
      <app-password-input label="Password" [formField]="fields.password" />
      <app-textarea label="Notes" [formField]="fields.notes" />
      <global-calendar ariaLabel="Date" [formField]="fields.date" />
      <app-file-picker label="Files" [formField]="fields.files" />
      <app-segmented-control label="Plan" [items]="items" [formField]="fields.plan" />
    </section>
    <pre id="values">{{ values() | json }}</pre>
    <div class="actions"><button (click)="submitted.set(true)">Validate</button>
    <button (click)="amount.focus({preventScroll: true})">Focus amount</button>
    <button (click)="toggle.focus({preventScroll: true})">Focus toggle</button>
    <app-button label="Open dialog" icon="pi pi-check" (click)="visible.set(true)" />
    <button (click)="toast.mostrarToast('First', null, 'info')">First toast</button>
    <button (click)="toast.mostrarToast('Replacement', null, 'correct')">Replace toast</button>
    </div>
    <app-dialog [(visible)]="visible" header="Preview dialog" closeAriaLabel="Close dialog">
      <input aria-label="Dialog input"><button dialogActions (click)="visible.set(false)">Done</button>
    </app-dialog>
    <section id="table"><h2>Table</h2><app-table [dataSource]="rows" [dataSourceColumns]="columns" [paginator]="true" /></section>
    <section id="horizontal"><h2>Horizontal</h2><app-stepper-control [steps]="steps">
      <ng-template appStepperStep [step]="0">Horizontal first</ng-template>
      <ng-template appStepperStep [step]="1">Horizontal second</ng-template>
    </app-stepper-control></section>
    <section id="vertical"><h2>Vertical</h2><app-stepper-control [steps]="steps" orientation="vertical">
      <ng-template appStepperStep [step]="0">Vertical first</ng-template>
      <ng-template appStepperStep [step]="1">Vertical second</ng-template>
    </app-stepper-control></section>
    <section><h2>Charts, avatar and pagination</h2><div class="chart"><app-charts [data]="chart" /></div>
      <div class="display"><app-avatar label="UI" /><app-pagination [totalRecords]="25" /></div></section>
    <section><h2>Direct exports</h2>
      <p-accordion [(value)]="panel"><p-accordion-panel value="one"><p-accordion-header>Direct accordion</p-accordion-header>
        <p-accordion-content>Direct content</p-accordion-content></p-accordion-panel></p-accordion>
      <button pTooltip="Keyboard tooltip" tooltipEvent="both">Tooltip</button>
      <button (click)="popover.toggle($event)">Popover</button><p-popover #popover>Popover content</p-popover>
      <button (click)="confirm($event)">Confirm action</button>
      <p-progress-spinner ariaLabel="Loading" /><app-petal-loader /><p-confirmpopup />
    </section>
  `,
})
export class UiPreviewComponent {
  private readonly confirmation = inject(ConfirmationService);
  readonly toast = inject(ToastService);
  readonly submitted = signal(false);
  readonly visible = signal(false);
  panel: string | number | string[] | number[] | null | undefined = null;
  readonly values = signal({name: '', amount: null as number | null, choice: null as Value | null,
    many: [] as Value[], enabled: false, accept: false, password: '', notes: '', date: null as Date | null,
    files: [] as File[], plan: null as Value | null});
  readonly fields = form(this.values, p => required(p.name, {message: 'Name required'}));
  readonly items = [{label: 'One', value: 'one'}, {label: 'Two', value: 'two'}];
  readonly rows = Array.from({length: 12}, (_, index) => ({name: 'Item ' + (12 - index)}));
  readonly columns: TableColumn[] = [{field: 'name', header: 'Name', type: 'text', modificable: true}];
  readonly steps: StepConfig[] = [{value: 0, label: 'Start', icon: 'pi pi-check'}, {value: 1, label: 'End'}];
  readonly chart: ChartData = {labels: ['One', 'Two'], datasets: [{label: 'Demo', data: [2, 3],
    backgroundColor: ['#10b981', '#6366f1'], borderColor: ['#10b981', '#6366f1'], borderWidth: 1}]};

  confirm(event: Event): void {
    this.confirmation.confirm({
      target: event.currentTarget as HTMLElement,
      message: 'Confirm this demo action?',
      accept: () => this.toast.mostrarToast('Confirmed', null, 'correct'),
    });
  }
}
