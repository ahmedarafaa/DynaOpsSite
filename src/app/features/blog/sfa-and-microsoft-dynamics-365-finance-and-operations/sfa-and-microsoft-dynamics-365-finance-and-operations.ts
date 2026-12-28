import { ChangeDetectionStrategy, Component } from '@angular/core';
import { SFA_D365_ARTICLE_CONTENT } from './sfa-and-microsoft-dynamics-365-finance-and-operations-content';
import { BlogArticlePage } from '../components/blog-article-page/blog-article-page';

@Component({
  selector: 'app-sfa-and-microsoft-dynamics-365-finance-and-operations',
  standalone: true,
  imports: [BlogArticlePage],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <app-blog-article-page [content]="content" />
  `,
})
export class SfaAndMicrosoftDynamics365FinanceAndOperations {
  protected readonly content = SFA_D365_ARTICLE_CONTENT;
}