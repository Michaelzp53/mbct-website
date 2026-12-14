export type AnalyticsEventName =
  | 'related_article_click'
  | 'topic_hub_click'
  | 'case_link_click'
  | 'article_to_service_click'
  | 'article_to_contact_click'
  | 'knowledge_search'
  | 'article_50_percent'
  | 'article_90_percent'
  | 'contact_form_submit_success'
  | 'page_view'
  | 'contact_page_visit'
  | 'contact_link_click'
  | 'phone_click'
  | 'email_click'

type AnalyticsParameters = Record<string, string | number | boolean | undefined>

declare global {
  interface Window {
    dataLayer?: unknown[]
    gtag?: (...args: unknown[]) => void
  }
}

/** Records only an action a visitor actually takes, queuing into dataLayer if gtag is not yet ready. */
export function trackEvent(eventName: AnalyticsEventName, parameters: AnalyticsParameters = {}) {
  if (typeof window === 'undefined') return
  if (typeof window.gtag !== 'function') {
    window.dataLayer = window.dataLayer || []
    window.gtag = function gtag() {
      // eslint-disable-next-line prefer-rest-params
      window.dataLayer?.push(arguments)
    }
  }
  window.gtag('event', eventName, parameters)
}
