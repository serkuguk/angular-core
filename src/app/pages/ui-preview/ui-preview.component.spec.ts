import {TestBed} from '@angular/core/testing';
import {provideTranslateService} from '@ngx-translate/core';
import {UiPreviewComponent} from '@pages/ui-preview/ui-preview.component';

describe('UiPreviewComponent', () => {
  it('shows required errors and propagates a native edit to Signal Forms', async () => {
    TestBed.configureTestingModule({
      imports: [UiPreviewComponent],
      providers: [provideTranslateService()],
    });
    const fixture = TestBed.createComponent(UiPreviewComponent);
    await fixture.whenStable();
    const root: HTMLElement = fixture.nativeElement;
    const validate = Array.from(root.querySelectorAll('button')).find(button => button.textContent?.trim() === 'Validate')!;
    validate.click();
    await fixture.whenStable();
    expect(root.textContent).toContain('Name required');
    const input = root.querySelector('app-basic-input input') as HTMLInputElement;
    expect(input.getAttribute('aria-invalid')).toBe('true');
    input.value = 'Preview name';
    input.dispatchEvent(new Event('input', {bubbles: true}));
    await fixture.whenStable();
    expect(fixture.componentInstance.values().name).toBe('Preview name');
    expect(root.querySelector('.form-field__error')).toBeNull();
  });
});
