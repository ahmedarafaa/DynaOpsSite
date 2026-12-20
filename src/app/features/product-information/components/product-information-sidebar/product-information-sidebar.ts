import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  computed,
  DestroyRef,
  DOCUMENT,
  ElementRef,
  inject,
  input,
  signal,
  viewChild,
} from '@angular/core';
import { RouterLink } from '@angular/router';

import { LanguageService } from '../../../../core/i18n/language';
import { Button } from '../../../../shared/ui/button/button';
import type {
  ProductInformationSidebarContent,
  ProductInformationTocItem,
} from './product-information-sidebar.model';

// A section counts as current once its top passes this line, just under the sticky header (px).
const SPY_LINE = 120;
// Space kept between the current link and the edges of the scrolling list (px).
const REVEAL_MARGIN = 24;

// Sticky "On this page" list with scroll-spy, and the demo card at the end of the column.
@Component({
  selector: 'app-product-information-sidebar',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, Button],
  templateUrl: './product-information-sidebar.html',
  styleUrl: './product-information-sidebar.css',
})
export class ProductInformationSidebar {
  readonly content = input.required<ProductInformationSidebarContent>();
  readonly items = input.required<ProductInformationTocItem[]>();

  private readonly document = inject(DOCUMENT);
  private readonly language = inject(LanguageService);
  private readonly current = signal<string | null>(null);
  private readonly toc = viewChild.required<ElementRef<HTMLElement>>('toc');

  protected readonly active = computed(() => this.current() ?? this.items()[0]?.id);
  // Base-href relative, so the same link works under / and /ar/ and still opens this page without JS.
  protected readonly page = computed(() => this.language.path().slice(1));

  constructor() {
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      const view = this.document.defaultView;
      if (!view) return;
      let frame = 0;
      const update = () => {
        let id: string | null = null;
        for (const item of this.items()) {
          const top = this.document.getElementById(item.id)?.getBoundingClientRect().top;
          if (top !== undefined && top <= SPY_LINE) id = item.id;
        }
        if (id === this.current()) return;
        this.current.set(id);
        this.reveal(this.active());
      };
      const onScroll = () => {
        view.cancelAnimationFrame(frame);
        frame = view.requestAnimationFrame(update);
      };
      view.addEventListener('scroll', onScroll, { passive: true });
      update();
      destroyRef.onDestroy(() => {
        view.removeEventListener('scroll', onScroll);
        view.cancelAnimationFrame(frame);
      });
    });
  }

  protected go(event: MouseEvent, id: string): void {
    const target = this.document.getElementById(id);
    if (!target || event.ctrlKey || event.metaKey || event.shiftKey || event.button !== 0) return;
    event.preventDefault();
    target.scrollIntoView({ behavior: this.behavior() });
  }

  // When the list scrolls on its own, centre the current link in it once it falls outside the visible part.
  private reveal(id: string | undefined): void {
    const nav = this.toc().nativeElement;
    const link = id ? nav.querySelector<HTMLElement>(`[data-toc="${id}"]`) : null;
    if (!link || nav.scrollHeight <= nav.clientHeight) return;
    const top = link.offsetTop;
    const bottom = top + link.offsetHeight;
    if (
      top >= nav.scrollTop + REVEAL_MARGIN &&
      bottom <= nav.scrollTop + nav.clientHeight - REVEAL_MARGIN
    ) {
      return;
    }
    nav.scrollTo({
      top: top - (nav.clientHeight - link.offsetHeight) / 2,
      behavior: this.behavior(),
    });
  }

  private behavior(): ScrollBehavior {
    const reduced = this.document.defaultView?.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    return reduced ? 'auto' : 'smooth';
  }
}
