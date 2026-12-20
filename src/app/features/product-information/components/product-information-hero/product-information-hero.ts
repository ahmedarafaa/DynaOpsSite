import { NgOptimizedImage } from '@angular/common';
import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

import { Button } from '../../../../shared/ui/button/button';
import type { ProductInformationHeroContent } from './product-information-hero.model';

@Component({
  selector: 'app-product-information-hero',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [NgOptimizedImage, RouterLink, Button],
  templateUrl: './product-information-hero.html',
  host: { class: 'block bg-subtle' },
})
export class ProductInformationHero {
  readonly content = input.required<ProductInformationHeroContent>();
}
