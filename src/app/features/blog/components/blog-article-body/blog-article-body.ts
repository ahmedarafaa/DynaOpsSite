import { NgTemplateOutlet } from '@angular/common';
import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

import { FaqAccordion } from '../../../../shared/ui/faq-accordion/faq-accordion';
import type { BlogArticleInline, BlogArticleSection } from './blog-article-body.model';

@Component({
  selector: 'app-blog-article-body',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [NgTemplateOutlet, RouterLink, FaqAccordion],
  templateUrl: './blog-article-body.html',
  host: { class: 'block' },
})
export class BlogArticleBody {
  readonly sections = input.required<BlogArticleSection[]>();

  protected text(run: BlogArticleInline): string {
    if (typeof run === 'string') return run;
    if ('strong' in run) return run.strong;
    if ('muted' in run) return run.muted;
    return run.link.text;
  }

  protected kind(run: BlogArticleInline): 'plain' | 'strong' | 'muted' | 'link' {
    if (typeof run === 'string') return 'plain';
    if ('strong' in run) return 'strong';
    if ('muted' in run) return 'muted';
    return 'link';
  }

  protected runsOf(item: string | BlogArticleInline[]): BlogArticleInline[] {
    return typeof item === 'string' ? [item] : item;
  }

  protected href(run: BlogArticleInline): string {
    return typeof run === 'object' && 'link' in run ? run.link.href : '';
  }

  // Site routes start with "/"; anything else opens in a new tab.
  protected internal(href: string): boolean {
    return href.startsWith('/');
  }
}
