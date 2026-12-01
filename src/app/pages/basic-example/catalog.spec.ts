import {readFileSync} from 'node:fs';
import {TestBed} from '@angular/core/testing';
import {provideTranslateService, TranslateService} from '@ngx-translate/core';
import {ConfirmationService, ToastService} from 'springest';
import {navabarData} from '@layouts/components/sidenav/nav-data';
import {FormsComponent} from '@pages/basic-example/components/forms/forms.component';
import {TablesComponent} from '@pages/basic-example/components/tables/tables.component';
import {CalendarExampleComponent} from '@pages/basic-example/components/calendar/calendar';
import {StepperComponent} from '@pages/basic-example/components/stepper/stepper.component';
import {FeedbackComponent} from '@pages/basic-example/components/feedback/feedback.component';
import {SelectorsComponent} from '@pages/basic-example/components/selectors/selectors.component';
import {ChartsExampleComponent} from '@pages/basic-example/components/charts/charts-example.component';

const en = JSON.parse(readFileSync('src/assets/i18n/en.json', 'utf8'));
const sp = JSON.parse(readFileSync('src/assets/i18n/sp.json', 'utf8'));

describe('Local component catalog behavior', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({providers: [provideTranslateService()]});
    const translate = TestBed.inject(TranslateService);
    translate.setTranslation('en', en);
    translate.setTranslation('sp', sp);
    translate.use('en');
  });

  it('resolves every catalog sidebar label using the submenu translation prefix in both languages', () => {
    const items = navabarData.find(item => item.routerLink === 'basic-examples')!.items!;
    const translate = TestBed.inject(TranslateService);
    for (const language of ['en', 'sp']) {
      translate.use(language);
      for (const item of items) {
        const key = 'SIDENAV_SUB.' + item.label;
        expect(translate.instant(key)).not.toBe(key);
        expect(translate.instant(key)).not.toBe('');
      }
    }
  });

  it('validates the active account fields, saves only valid profiles and resets state', async () => {
    const component = TestBed.createComponent(FormsComponent).componentInstance;
    await component.onSubmit(new Event('submit'));
    expect(component.saved()).toBe(false);
    expect(component.form.name().touched()).toBe(true);
    component.model.set({type: 'LEGAL', name: 'Acme', inn: '12345', lastName: ''});
    await component.onSubmit(new Event('submit'));
    expect(component.saved()).toBe(true);
    component.model.update(model => ({...model, type: 'PERSON'}));
    await component.onSubmit(new Event('submit'));
    expect(component.saved()).toBe(false);
    component.files.set([new File(['test'], 'demo.txt')]);
    component.reset();
    expect(component.files()).toEqual([]);
    expect(component.submitted()).toBe(false);
    expect(component.form.name().touched()).toBe(false);
  });

  it('slices real pages and applies edits to the correct record without mutating input rows', () => {
    const component = TestBed.createComponent(TablesComponent).componentInstance;
    expect(component.pageData().map(row => row.id)).toEqual([1, 2, 3, 4, 5]);
    component.first.set(5);
    const original = component.pageData()[0];
    expect(original.id).toBe(6);
    component.updateSelectedRow({data: original, field: 'value', newValue: '99'});
    expect(component.pageData()[0].value).toBe('99');
    expect(original.value).toBe('57');
    component.updateSelectedRow({data: original, field: 'value', newValue: ' '});
    expect(component.pageData()[0].value).toBe('99');
    component.first.set(10);
    expect(component.pageData().map(row => row.id)).toEqual([11, 12]);
  });

  it('requires a date, confirms a selected date and clears confirmation on reset', () => {
    const component = TestBed.createComponent(CalendarExampleComponent).componentInstance;
    component.submit();
    expect(component.saved()).toBe(false);
    component.formModel.set({createdAt: new Date(2026, 11, 1)});
    component.submit();
    expect(component.saved()).toBe(true);
    component.reset();
    expect(component.formModel().createdAt).toBeNull();
    expect(component.saved()).toBe(false);
  });

  it('does not complete an invalid workflow and resets successful submission', async () => {
    const component = TestBed.createComponent(StepperComponent).componentInstance;
    await component.onStepperComplete();
    expect(component.completed()).toBe(false);
    component.stepperModel.set({personalInfo: {fullName: 'Ada Lovelace', email: 'ada@example.test'}, addressDetails: {streetAddress: 'Main', city: 'Madrid', postalCode: '28001'}});
    await component.onStepperComplete();
    expect(component.completed()).toBe(true);
    component.resetForm();
    expect(component.completed()).toBe(false);
    expect(component.stepperFormGroup.personalInfo.email().touched()).toBe(false);
  });

  it('opens anchored confirmation, applies only on accept, and emits all toast variants', () => {
    const fixture = TestBed.createComponent(FeedbackComponent);
    const component = fixture.componentInstance;
    const confirmation = fixture.debugElement.injector.get(ConfirmationService);
    const confirm = jest.spyOn(confirmation, 'confirm');
    const toast = jest.spyOn(TestBed.inject(ToastService), 'mostrarToast');
    const target = document.createElement('button');
    component.confirm({currentTarget: target} as unknown as MouseEvent);
    expect(component.result()).toBe('CATALOG.noAction');
    expect(confirm.mock.calls[0][0].target).toBe(target);
    confirm.mock.calls[0][0].accept?.();
    expect(component.result()).toBe('CATALOG.applied');
    component.variants.forEach(variant => component.notify(variant));
    expect(toast.mock.calls.map(call => call[2])).toEqual(['correct', 'info', 'warn', 'error']);
  });

  it('updates selector options, charts and workflow labels when language changes', () => {
    const selectors = TestBed.createComponent(SelectorsComponent).componentInstance;
    const charts = TestBed.createComponent(ChartsExampleComponent).componentInstance;
    const stepper = TestBed.createComponent(StepperComponent).componentInstance;
    const forms = TestBed.createComponent(FormsComponent).componentInstance;
    const calendar = TestBed.createComponent(CalendarExampleComponent).componentInstance;
    forms.quantity.set(1234);
    calendar.formModel.set({createdAt: new Date(2026, 11, 1)});
    expect(forms.formattedPrice()).toBe('\u20ac49.50');
    expect(forms.formattedQuantity()).toBe('1,234');
    expect(calendar.formattedDate()).toBe('Dec 1, 2026');
    expect(selectors.optionList()[0].name).toBe('Rome');
    expect(charts.chartData().datasets[0].label).toBe('Revenue');
    TestBed.inject(TranslateService).use('sp');
    expect(selectors.optionList()[0].name).toBe('Roma');
    expect(charts.chartData().datasets[0].label).toBe('Ingresos');
    expect(stepper.stepperSteps()[0].label).toBe('Datos personales');
    expect(forms.formattedPrice()).toBe('49,50\u00a0\u20ac');
    expect(forms.formattedQuantity()).toBe('1234');
    expect(calendar.formattedDate()).toBe('1 dic 2026');
    forms.price.set(null);
    expect(forms.formattedPrice()).toBe('Sin seleccionar');
    expect(Object.keys(en.CATALOG).sort()).toEqual(Object.keys(sp.CATALOG).sort());
  });
});
