import { ChangeDetectionStrategy, Component } from '@angular/core';

import { BlogArticlePage } from '../components/blog-article-page/blog-article-page';
import { INVENTORY_SYSTEMS_ARTICLE_CONTENT } from './periodic-vs-perpetual-inventory-content';

@Component({
  selector: 'app-periodic-vs-perpetual-inventory',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [BlogArticlePage],
  template: `<app-blog-article-page [content]="content" />`,
  host: { class: 'block' },
})
export class PeriodicVsPerpetualInventory {
  protected readonly content = INVENTORY_SYSTEMS_ARTICLE_CONTENT;
}
