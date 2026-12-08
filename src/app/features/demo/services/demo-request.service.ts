import { Injectable } from '@angular/core';

import { environment } from '../../../../environments/environment';
import type { DemoRequest } from '../demo.model';

const ENDPOINT = 'https://api.web3forms.com/submit';

@Injectable({ providedIn: 'root' })
export class DemoRequestService {
  async send(request: DemoRequest): Promise<void> {
    const response = await fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        access_key: environment.web3formsKey,
        subject: `New demo request from ${request.company || request.name}`,
        from_name: 'DynaOps365 Website',
        ...request,
      }),
    });
    // Web3Forms can report a rejected submission in the body, so check both.
    const result: { success?: boolean } = await response.json().catch(() => ({}));
    if (!response.ok || !result.success) {
      throw new Error(`Demo request failed with status ${response.status}`);
    }
  }
}
