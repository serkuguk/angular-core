import {ChangeDetectionStrategy, Component} from '@angular/core';
import {TranslatePipe} from '@ngx-translate/core';
import {Accordion, AccordionContent, AccordionHeader, AccordionPanel, AvatarComponent} from 'springest';

@Component({
  selector: 'app-display',
  imports: [TranslatePipe, AvatarComponent, Accordion, AccordionPanel, AccordionHeader, AccordionContent],
  templateUrl: './display.component.html',
  styleUrl: './display.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DisplayComponent {}
