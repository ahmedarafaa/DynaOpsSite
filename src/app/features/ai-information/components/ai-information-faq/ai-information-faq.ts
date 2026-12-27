import { ChangeDetectionStrategy, Component, input, signal } from '@angular/core';

import type { AiInformationFaqItem } from './ai-information-faq.model';

// Single-open accordion; Figma opens the first question.
@Component({
  selector: 'app-ai-information-faq',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './ai-information-faq.html',
  host: { class: 'flex flex-col' },
})
export class AiInformationFaq {
  readonly items = input.required<AiInformationFaqItem[]>();

  protected readonly open = signal<number | null>(0);

  protected toggle(index: number): void {
    this.open.set(this.open() === index ? null : index);
  }
}
