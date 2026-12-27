import { NgOptimizedImage } from '@angular/common';
import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

import { Button } from '../../../../shared/ui/button/button';
import type { AiInformationHeroContent } from './ai-information-hero.model';

@Component({
  selector: 'app-ai-information-hero',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [NgOptimizedImage, RouterLink, Button],
  templateUrl: './ai-information-hero.html',
  host: { class: 'block bg-subtle' },
})
export class AiInformationHero {
  readonly content = input.required<AiInformationHeroContent>();
}
