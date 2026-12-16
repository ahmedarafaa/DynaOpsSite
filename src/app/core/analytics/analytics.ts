import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { inject, Injectable, PLATFORM_ID } from '@angular/core';

import { environment } from '../../../environments/environment';
import type { AnalyticsEvent, AnalyticsEventParams } from './analytics.model';

// PostHog: pageviews (auto via History API), autocapture and session replay with inputs masked.
// Google Tag Manager: reads the events pushed to window.dataLayer.
@Injectable({ providedIn: 'root' })
export class Analytics {
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  private readonly document = inject(DOCUMENT);

  init(): void {
    if (!this.isBrowser) {
      return;
    }

    this.loadTagManager();

    if (!environment.posthogKey) {
      return;
    }

    // Loaded in an idle, lazy chunk so posthog-js stays off the initial bundle and first paint.
    const load = () =>
      import('posthog-js').then(({ default: posthog }) =>
        posthog.init(environment.posthogKey, {
          api_host: environment.posthogHost,
          defaults: '2026-08-30',
          // session_recording: { maskAllInputs: true },
        }),
      );

    if ('requestIdleCallback' in window) {
      requestIdleCallback(load);
    } else {
      load();
    }
  }

  // Events pushed before gtm.js loads wait in the array and are read once it arrives.
  track(event: AnalyticsEvent, params: AnalyticsEventParams): void {
    if (!this.isBrowser) {
      return;
    }
    window.dataLayer ??= [];
    window.dataLayer.push({ event, ...params });
  }

  private loadTagManager(): void {
    if (!environment.gtmId) {
      return;
    }
    window.dataLayer ??= [];
    window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });

    const script = this.document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtm.js?id=${environment.gtmId}`;
    this.document.head.appendChild(script);
  }
}
