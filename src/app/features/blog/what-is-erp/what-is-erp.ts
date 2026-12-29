import { ChangeDetectionStrategy, Component } from '@angular/core';

import { BlogArticlePage } from '../components/blog-article-page/blog-article-page';
import { WHAT_IS_ERP_ARTICLE_CONTENT } from './what-is-erp-content';

@Component({
  selector: 'app-what-is-erp',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [BlogArticlePage],
  template: `<app-blog-article-page [content]="content" />`,
  host: { class: 'block' },
})
export class WhatIsErp {
  protected readonly content = WHAT_IS_ERP_ARTICLE_CONTENT;
}
