import { ChangeDetectionStrategy, Component } from '@angular/core';

import { BlogArticlePage } from '../components/blog-article-page/blog-article-page';
import { SFA_D365_ARTICLE_CONTENT } from './sfa-and-microsoft-dynamics-365-finance-and-operations-content';

@Component({
  selector: 'app-sfa-and-microsoft-dynamics-365-finance-and-operations',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [BlogArticlePage],
  template: `<app-blog-article-page [content]="content" />`,
  host: { class: 'block' },
})
export class SfaAndMicrosoftDynamics365FinanceAndOperations {
  protected readonly content = SFA_D365_ARTICLE_CONTENT;
}
