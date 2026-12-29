import { ChangeDetectionStrategy, Component } from '@angular/core';

import { BlogArticlePage } from '../components/blog-article-page/blog-article-page';
import { WHAT_IS_CRM_ARTICLE_CONTENT } from './what-is-crm-content';

@Component({
  selector: 'app-what-is-crm',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [BlogArticlePage],
  template: `<app-blog-article-page [content]="content" />`,
  host: { class: 'block' },
})
export class WhatIsCrm {
  protected readonly content = WHAT_IS_CRM_ARTICLE_CONTENT;
}
