import {ChangeDetectionStrategy, Component, computed, inject, signal} from '@angular/core';
import {
  BasicInputComponent,
  FormFieldComponent,
  ButtonComponent,
  StepConfig,
  StepperControlComponent,
  StepperStepDirective
} from "springest";
import {FormControl, ReactiveFormsModule} from "@angular/forms";
import {TranslatePipe, TranslateService} from "@ngx-translate/core";
import {toSignal} from "@angular/core/rxjs-interop";
import {FormField, form, required, minLength, email, pattern, submit} from "@angular/forms/signals";

/**
 * Interface for the stepper form data structure
 */
interface StepperFormData {
  personalInfo: {
    fullName: string;
    email: string;
  };
  addressDetails: {
    streetAddress: string;
    city: string;
    postalCode: string;
  };
}

@Component({
  selector: 'app-stepper',
  imports: [
    StepperControlComponent,
    StepperStepDirective,
    ReactiveFormsModule,
    TranslatePipe,
    ButtonComponent,
    FormFieldComponent,
    BasicInputComponent,
    FormField
  ],
  templateUrl: './stepper.component.html',
  styleUrl: './stepper.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StepperComponent {

  /**
   * Form control for tracking the current step
   */
  public stepperControl = new FormControl<number>(0, {nonNullable: true});

  /**
   * Signal model backing the stepper form
   */
  public stepperModel = signal<StepperFormData>({
    personalInfo: {fullName: '', email: ''},
    addressDetails: {streetAddress: '', city: '', postalCode: ''}
  });

  /**
   * Main signal form containing all stepper data
   */
  public stepperFormGroup = form(this.stepperModel, (p) => {
    required(p.personalInfo.fullName);
    minLength(p.personalInfo.fullName, 3);
    required(p.personalInfo.email);
    email(p.personalInfo.email);
    required(p.addressDetails.streetAddress);
    required(p.addressDetails.city);
    required(p.addressDetails.postalCode);
    pattern(p.addressDetails.postalCode, /^\d{5}(-\d{4})?$/);
  });

  readonly copy = toSignal(inject(TranslateService).stream('CATALOG'), {initialValue: {}});
  readonly completed = signal(false);
  readonly verticalCompleted = signal(false);
  readonly submitted = signal(false);
  readonly errors = computed(() => ({required: this.copy().required, minLength: this.copy().minLength, email: this.copy().emailError, pattern: this.copy().postalError}));
  readonly stepperSteps = computed<StepConfig[]>(() => [
    {value: 0, label: this.copy().personal, icon: 'pi pi-user'},
    {value: 1, label: this.copy().address, icon: 'pi pi-map-marker'},
    {value: 2, label: this.copy().review, icon: 'pi pi-check'},
  ]);

  /**
   * Get the personal info form field group
   */
  get personalInfoGroup() {
    return this.stepperFormGroup.personalInfo;
  }

  /**
   * Get the address details form field group
   */
  get addressDetailsGroup() {
    return this.stepperFormGroup.addressDetails;
  }

  async onStepperComplete(): Promise<void> {
    this.submitted.set(true);
    this.completed.set(false);
    await submit(this.stepperFormGroup, async () => {this.completed.set(true);});
  }

  /**
   * Reset the form to initial state
   */
  public resetForm(): void {
    this.stepperFormGroup().reset({
      personalInfo: {fullName: '', email: ''},
      addressDetails: {streetAddress: '', city: '', postalCode: ''}
    });
    this.stepperControl.setValue(0);
    this.completed.set(false);
    this.submitted.set(false);
  }
}
