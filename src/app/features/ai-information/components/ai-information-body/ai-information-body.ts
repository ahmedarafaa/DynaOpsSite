import { NgTemplateOutlet } from '@angular/common';
import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

import { FaqAccordion } from '../../../../shared/ui/faq-accordion/faq-accordion';
import type {
  AiInformationLink,
  AiInformationListItem,
  AiInformationSection,
} from './ai-information-body.model';

// The reference text: numbered sections of headings, paragraphs, lists, tables, the FAQ and office cards.
@Component({
  selector: 'app-ai-information-body',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [NgTemplateOutlet, RouterLink, FaqAccordion],
  templateUrl: './ai-information-body.html',
  // Figma stacks the sections 48 / 56 / 72px apart (phone / tablet / desktop).
  host: { class: 'flex flex-col gap-12 md:gap-14 xl:gap-18' },
})
export class AiInformationBody {
  readonly sections = input.required<AiInformationSection[]>();

  protected link(item: AiInformationListItem): AiInformationLink | null {
    return typeof item === 'string' ? null : item;
  }

  protected text(item: AiInformationListItem): string {
    return typeof item === 'string' ? item : item.label;
  }

  protected internal(href: string): boolean {
    return href.startsWith('/');
  }
}
