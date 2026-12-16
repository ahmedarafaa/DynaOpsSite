import { ChangeDetectionStrategy, Component, inject } from '@angular/core';

import { Analytics } from '../../core/analytics/analytics';
import { WHATSAPP_URL } from '../contact';

@Component({
  selector: 'app-whatsapp-button',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'contents' },
  template: `
    @if (href) {
      <a
        [href]="href"
        target="_blank"
        rel="noopener"
        [attr.aria-label]="label"
        [attr.title]="label"
        (click)="analytics.track('whatsapp_click', { click_location: 'floating_button' })"
        class="fixed start-4 bottom-4 z-40 flex size-14 items-center justify-center rounded-full border border-line-subtle bg-surface shadow-md transition-transform hover:scale-110 active:scale-95 motion-reduce:transition-none md:start-6 md:bottom-6 xl:start-8 xl:bottom-8"
      >
        <img src="/icons/shared/whatsapp-brand.svg" alt="" width="28" height="28" class="size-7" />
      </a>
    }
  `,
})
export class WhatsappButton {
  protected readonly analytics = inject(Analytics);
  protected readonly href = WHATSAPP_URL;
  protected readonly label = $localize`:@@whatsapp.button.label:Chat with us on WhatsApp`;
}
