import { onCLS, onINP, onFCP, onLCP, onTTFB } from 'web-vitals';

export const GA_MEASUREMENT_ID = 'G-4WJD35TY5L';

function callGtag(...args) {
  if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
    window.gtag(...args);
  }
}

/**
 * Send a GA4 page_view hit for the active route.
 */
export function trackPageView(path, title) {
  callGtag('event', 'page_view', {
    page_path: path,
    page_location: typeof window !== 'undefined' ? window.location.href : undefined,
    page_title: title || (typeof document !== 'undefined' ? document.title : undefined),
    send_to: GA_MEASUREMENT_ID,
  });
}

/**
 * Send a custom GA4 event through gtag.
 */
export function trackEvent(eventName, params = {}) {
  callGtag('event', eventName, {
    ...params,
    send_to: GA_MEASUREMENT_ID,
  });
}

export function trackDownloadCV(source) {
  trackEvent('download_cv', {
    event_category: 'engagement',
    event_label: source,
  });
}

export function trackProjectOpen(projectId, projectName) {
  trackEvent('project_open', {
    event_category: 'portfolio',
    project_id: projectId,
    project_name: projectName,
  });
}

export function trackContactFormSubmit(status) {
  trackEvent('contact_form_submit', {
    event_category: 'contact',
    status,
  });
}

/**
 * Report Core Web Vitals (using onINP for web-vitals v4) to GA4.
 */
export function initWebVitals() {
  const sendMetric = (metric) => {
    trackEvent(metric.name, {
      value: Math.round(metric.name === 'CLS' ? metric.value * 1000 : metric.value),
      event_category: 'Web Vitals',
      event_label: metric.id,
      non_interaction: true,
    });
  };

  onCLS(sendMetric);
  onINP(sendMetric);
  onFCP(sendMetric);
  onLCP(sendMetric);
  onTTFB(sendMetric);
}
