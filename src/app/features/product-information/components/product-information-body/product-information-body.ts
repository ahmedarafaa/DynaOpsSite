import { NgTemplateOutlet } from '@angular/common';
import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

import { ProductInformationFaq } from '../product-information-faq/product-information-faq';
import type {
  ProductInformationLink,
  ProductInformationListItem,
  ProductInformationSection,
} from './product-information-body.model';

// The reference text: numbered sections of headings, paragraphs, lists, tables, the FAQ and office cards.
@Component({
  selector: 'app-product-information-body',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [NgTemplateOutlet, RouterLink, ProductInformationFaq],
  templateUrl: './product-information-body.html',
  // Figma stacks the sections 48 / 56 / 72px apart (phone / tablet / desktop).
  host: { class: 'flex flex-col gap-12 md:gap-14 xl:gap-18' },
})
export class ProductInformationBody {
  readonly sections = input.required<ProductInformationSection[]>();

  protected link(item: ProductInformationListItem): ProductInformationLink | null {
    return typeof item === 'string' ? null : item;
  }

  protected text(item: ProductInformationListItem): string {
    return typeof item === 'string' ? item : item.label;
  }

  protected internal(href: string): boolean {
    return href.startsWith('/');
  }
}
