import {
  ChangeDetectionStrategy,
  Component,
  computed,
  DestroyRef,
  effect,
  inject,
} from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { map } from 'rxjs';

import { faqSchema } from '../../core/seo/schemas';
import { StructuredDataService } from '../../core/seo/structured-data';
import { FooterCta } from '../../layout/footer/footer-cta.directive';
import { Button } from '../../shared/ui/button/button';
import { CtaContainer } from '../../shared/ui/cta-container/cta-container';
import { AiInformationBody } from './components/ai-information-body/ai-information-body';
import type { AiInformationSection } from './components/ai-information-body/ai-information-body.model';
import { AiInformationHero } from './components/ai-information-hero/ai-information-hero';
import { AiInformationSidebar } from './components/ai-information-sidebar/ai-information-sidebar';
import { AI_INFORMATION_CONTENT } from './ai-information-content';

// The official product reference: hero, sticky "On this page" sidebar from lg, the numbered sections, footer CTA.
@Component({
  selector: 'app-ai-information',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    RouterLink,
    AiInformationHero,
    AiInformationSidebar,
    AiInformationBody,
    FooterCta,
    CtaContainer,
    Button,
  ],
  templateUrl: './ai-information.html',
  host: { class: 'block' },
})
export class AiInformation {
  protected readonly content = AI_INFORMATION_CONTENT;

  protected readonly sections = toSignal(
    inject(ActivatedRoute).data.pipe(map((data) => data['sections'] as AiInformationSection[])),
    { requireSync: true },
  );

  protected readonly toc = computed(() =>
    this.sections().map(({ id, nav }) => ({ id, label: nav })),
  );

  constructor() {
    const structuredData = inject(StructuredDataService);
    effect(() => {
      const faq = this.sections()
        .flatMap(({ blocks }) => blocks)
        .flatMap((block) => (block.kind === 'faq' ? block.items : []));
      structuredData.set('page', [faqSchema(faq)]);
    });
    inject(DestroyRef).onDestroy(() => structuredData.remove('page'));
  }
}
