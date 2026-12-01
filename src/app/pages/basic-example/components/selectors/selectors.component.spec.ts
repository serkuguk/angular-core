import {TestBed} from '@angular/core/testing';
import {provideTranslateService, TranslateService} from '@ngx-translate/core';
import {readFileSync} from 'node:fs';
import {SelectorsComponent} from './selectors.component';

describe('SelectorsComponent with the packaged select', () => {
  beforeAll(() => Object.defineProperty(window, 'matchMedia', {
    configurable: true, value: jest.fn(() => ({matches: false})),
  }));
  afterAll(() => Reflect.deleteProperty(window, 'matchMedia'));

  it('stores the selected code and propagates actual blur to the signal form', async () => {
    TestBed.configureTestingModule({
      imports: [SelectorsComponent],
      providers: [provideTranslateService()],
    });
    const translate = TestBed.inject(TranslateService);
    translate.setTranslation('en', JSON.parse(readFileSync('src/assets/i18n/en.json', 'utf8')));
    translate.use('en');
    const fixture = TestBed.createComponent(SelectorsComponent);
    fixture.detectChanges();
    await fixture.whenStable();
    const select: HTMLElement = fixture.nativeElement.querySelector('p-select');
    expect(select.querySelector('.p-select-label')?.textContent?.trim()).toBe('');
    const cityLabel: HTMLElement = fixture.nativeElement.querySelector('app-form-field label');
    expect(cityLabel.textContent?.trim()).toBe('City');
    fixture.componentInstance.selectedStacks.set([]);
    fixture.detectChanges();
    await fixture.whenStable();
    expect(fixture.nativeElement.querySelector('p-multiselect .p-multiselect-label')?.textContent?.trim()).toBe('Choose teams');
    select.click();
    fixture.detectChanges();
    await fixture.whenStable();
    const rome = Array.from<HTMLElement>(document.querySelectorAll('[role="option"]'))
      .find(option => option.textContent?.trim() === 'Rome');
    expect(rome).toBeDefined();
    rome!.click();
    fixture.detectChanges();
    await fixture.whenStable();
    expect(fixture.componentInstance.form().createdAt).toBe('RM');

    const combobox: HTMLElement = select.querySelector('[role="combobox"]')!;
    combobox.focus();
    combobox.blur();
    fixture.detectChanges();
    await fixture.whenStable();
    expect(fixture.componentInstance.dropdownForm.createdAt().touched()).toBe(true);
  });
});
