import { ChangeDetectionStrategy, Component, ElementRef, inject, signal } from '@angular/core';

import { Analytics } from '../../core/analytics/analytics';
import type { AnalyticsEvent } from '../../core/analytics/analytics.model';
import { PHONE_URL, WHATSAPP_URL } from '../contact';

@Component({
  selector: 'app-whatsapp-button',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'contents',
    '(document:click)': 'onDocumentClick($event)',
    '(document:keydown.escape)': 'open.set(false)',
  },
  template: `
    @if (whatsappUrl || phoneUrl) {
      <div
        class="fixed start-4 bottom-4 z-40 flex flex-col items-start gap-3 md:start-6 md:bottom-6 xl:start-8 xl:bottom-8"
      >
        @if (open()) {
          <ul
            id="contact-menu"
            class="flex w-56 flex-col gap-1 rounded-lg border border-line-subtle bg-surface p-2 shadow-md"
          >
            @if (whatsappUrl) {
              <li>
                <a
                  [href]="whatsappUrl"
                  target="_blank"
                  rel="noopener"
                  (click)="choose('whatsapp_click')"
                  class="flex items-center gap-3 rounded-md px-3 py-2.5 text-label-md text-fg transition-colors hover:bg-subtle"
                >
                  <img
                    src="/icons/shared/whatsapp-green.svg"
                    alt=""
                    width="28"
                    height="28"
                    class="size-6"
                  />
                  {{ whatsappLabel }}
                </a>
              </li>
            }
            @if (phoneUrl) {
              <li>
                <a
                  [href]="phoneUrl"
                  (click)="choose('phone_click')"
                  class="flex items-center gap-3 rounded-md px-3 py-2.5 text-label-md text-fg transition-colors hover:bg-subtle"
                >
                  <img
                    src="/icons/shared/call-02-brand.svg"
                    alt=""
                    width="28"
                    height="28"
                    class="size-6"
                  />
                  {{ callLabel }}
                </a>
              </li>
            }
          </ul>
        }
        <button
          type="button"
          [attr.aria-label]="label"
          [attr.title]="label"
          [attr.aria-expanded]="open()"
          aria-controls="contact-menu"
          (click)="open.set(!open())"
          class="cursor-pointer flex size-14 items-center justify-center rounded-full border border-line-subtle bg-surface shadow-md transition-transform hover:scale-110 active:scale-95 motion-reduce:transition-none"
        >
          <img
            src="/icons/shared/customer-support-brand.svg"
            alt=""
            width="24"
            height="24"
            class="size-7"
          />
        </button>
      </div>
    }
  `,
})
export class WhatsappButton {
  private readonly analytics = inject(Analytics);
  private readonly host = inject(ElementRef<HTMLElement>);
  protected readonly open = signal(false);
  protected readonly whatsappUrl = WHATSAPP_URL;
  protected readonly phoneUrl = PHONE_URL;
  protected readonly label = $localize`:@@whatsapp.button.label:Contact us`;
  protected readonly whatsappLabel = $localize`:@@whatsapp.menu.whatsapp:WhatsApp`;
  protected readonly callLabel = $localize`:@@whatsapp.menu.call:Call us`;

  protected choose(event: AnalyticsEvent): void {
    this.analytics.track(event, { click_location: 'floating_button' });
    this.open.set(false);
  }

  // The host is display: contents, so check the event target against its children.
  protected onDocumentClick(event: Event): void {
    if (this.open() && !this.host.nativeElement.contains(event.target as Node)) {
      this.open.set(false);
    }
  }
}
