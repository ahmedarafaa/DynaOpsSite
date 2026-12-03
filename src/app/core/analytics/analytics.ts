import { isPlatformBrowser } from '@angular/common';
import { inject, Injectable, PLATFORM_ID } from '@angular/core';

import { environment } from '../../../environments/environment';

// Pageviews (auto via History API), autocapture and session replay with inputs masked.
@Injectable({ providedIn: 'root' })
export class Analytics {
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));

  init(): void {
    if (!this.isBrowser || !environment.posthogKey) {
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
}
