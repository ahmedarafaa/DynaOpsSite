import { inject, LOCALE_ID } from '@angular/core';
import type { ResolveFn } from '@angular/router';

import { langFromLocale } from '../../core/i18n/language';
import type { AiInformationSection } from './components/ai-information-body/ai-information-body.model';

// The Arabic reference text is structured differently from the English one, so each language
// keeps its own section list instead of $localize ids, and only the current one is downloaded.
export const aiInformationSectionsResolver: ResolveFn<AiInformationSection[]> = () =>
  langFromLocale(inject(LOCALE_ID)) === 'ar'
    ? import('./ai-information-sections.ar').then((m) => m.AI_INFORMATION_SECTIONS_AR)
    : import('./ai-information-sections.en').then((m) => m.AI_INFORMATION_SECTIONS_EN);
