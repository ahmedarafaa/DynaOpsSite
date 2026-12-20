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
import { ProductInformationBody } from './components/product-information-body/product-information-body';
import type { ProductInformationSection } from './components/product-information-body/product-information-body.model';
import { ProductInformationHero } from './components/product-information-hero/product-information-hero';
import { ProductInformationSidebar } from './components/product-information-sidebar/product-information-sidebar';
import { PRODUCT_INFORMATION_CONTENT } from './product-information-content';

// The official product reference: hero, sticky "On this page" sidebar from lg, the numbered sections, footer CTA.
@Component({
  selector: 'app-product-information',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    RouterLink,
    ProductInformationHero,
    ProductInformationSidebar,
    ProductInformationBody,
    FooterCta,
    CtaContainer,
    Button,
  ],
  templateUrl: './product-information.html',
  host: { class: 'block' },
})
export class ProductInformation {
  protected readonly content = PRODUCT_INFORMATION_CONTENT;

  protected readonly sections = toSignal(
    inject(ActivatedRoute).data.pipe(
      map((data) => data['sections'] as ProductInformationSection[]),
    ),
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
