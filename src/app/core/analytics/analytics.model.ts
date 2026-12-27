export type AnalyticsEvent = 'whatsapp_click' | 'phone_click';

export type ClickLocation = 'floating_button' | 'footer';

export interface AnalyticsEventParams {
  click_location: ClickLocation;
}

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
  }
}
