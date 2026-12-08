import type { AbstractControl, ValidationErrors } from '@angular/forms';

const PERSONAL_PROVIDERS = new Set([
  'gmail',
  'googlemail',
  'yahoo',
  'ymail',
  'rocketmail',
  'hotmail',
  'outlook',
  'live',
  'msn',
  'windowslive',
  'icloud',
  'me',
  'mac',
  'aol',
  'proton',
  'protonmail',
  'pm',
  'gmx',
  'mail',
  'email',
  'yandex',
  'zoho',
  'zohomail',
  'tutanota',
  'tuta',
  'fastmail',
  'hey',
  'inbox',
  'qq',
  '163',
  '126',
  'naver',
  'rediffmail',
]);

// Matches on the provider name, so regional domains such as yahoo.co.uk are caught too.
export function businessEmailValidator(control: AbstractControl<string>): ValidationErrors | null {
  const domain = control.value.trim().toLowerCase().split('@')[1] ?? '';
  const provider = domain.split('.')[0];
  return PERSONAL_PROVIDERS.has(provider) ? { businessEmail: true } : null;
}
