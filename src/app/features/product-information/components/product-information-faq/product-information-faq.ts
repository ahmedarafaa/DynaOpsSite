import { ChangeDetectionStrategy, Component, input, signal } from '@angular/core';

import type { ProductInformationFaqItem } from './product-information-faq.model';

// Single-open accordion; Figma opens the first question.
@Component({
  selector: 'app-product-information-faq',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './product-information-faq.html',
  host: { class: 'flex flex-col' },
})
export class ProductInformationFaq {
  readonly items = input.required<ProductInformationFaqItem[]>();

  protected readonly open = signal<number | null>(0);

  protected toggle(index: number): void {
    this.open.set(this.open() === index ? null : index);
  }
}
