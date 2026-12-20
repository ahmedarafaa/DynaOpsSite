import { inject, LOCALE_ID } from '@angular/core';
import type { ResolveFn } from '@angular/router';

import { langFromLocale } from '../../core/i18n/language';
import type { ProductInformationSection } from './components/product-information-body/product-information-body.model';

// The Arabic reference text is structured differently from the English one, so each language
// keeps its own section list instead of $localize ids, and only the current one is downloaded.
export const productInformationSectionsResolver: ResolveFn<ProductInformationSection[]> = () =>
  langFromLocale(inject(LOCALE_ID)) === 'ar'
    ? import('./product-information-sections.ar').then((m) => m.PRODUCT_INFORMATION_SECTIONS_AR)
    : import('./product-information-sections.en').then((m) => m.PRODUCT_INFORMATION_SECTIONS_EN);
