import { ChangeDetectionStrategy, Component, input, linkedSignal } from '@angular/core';

import type { FaqItem } from './faq-accordion.model';

// Single-open accordion; a new item list resets it to initialOpen.
@Component({
  selector: 'app-faq-accordion',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './faq-accordion.html',
  host: { class: 'flex flex-col' },
})
export class FaqAccordion {
  readonly items = input.required<FaqItem[]>();
  // Prefixes the answer ids, so give each accordion on a page its own.
  readonly idPrefix = input('faq');
  readonly initialOpen = input<number | null>(null);

  protected readonly open = linkedSignal(() => {
    this.items();
    return this.initialOpen();
  });

  protected toggle(index: number): void {
    this.open.set(this.open() === index ? null : index);
  }
}
