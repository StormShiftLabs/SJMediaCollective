// Privacy-friendly analytics utility
// Supports multiple providers: Plausible, Google Analytics, or custom

type AnalyticsEvent = {
  name: string;
  properties?: Record<string, string | number | boolean>;
};

class Analytics {
  private initialized = false;
  private provider: string;

  constructor() {
    this.provider = import.meta.env.VITE_ANALYTICS_PROVIDER || 'none';
    this.init();
  }

  private init() {
    if (this.provider === 'none' || this.initialized) return;

    // Initialize based on provider
    switch (this.provider.toLowerCase()) {
      case 'plausible':
        this.initPlausible();
        break;
      case 'google':
        this.initGoogleAnalytics();
        break;
      default:
        console.log('📊 Analytics: No provider configured');
    }

    this.initialized = true;
  }

  private initPlausible() {
    const script = document.createElement('script');
    script.defer = true;
    script.dataset.domain = window.location.hostname;
    script.src = 'https://plausible.io/js/script.js';
    document.head.appendChild(script);
    console.log('📊 Analytics: Plausible initialized');
  }

  private initGoogleAnalytics() {
    const gaId = import.meta.env.VITE_GA_ID;
    if (!gaId) {
      console.warn('📊 Analytics: Google Analytics ID not configured');
      return;
    }

    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${gaId}`;
    document.head.appendChild(script);

    window.dataLayer = window.dataLayer || [];
    function gtag(...args: any[]) {
      window.dataLayer.push(args);
    }
    gtag('js', new Date());
    gtag('config', gaId);

    console.log('📊 Analytics: Google Analytics initialized');
  }

  trackEvent(event: AnalyticsEvent) {
    if (!this.initialized || this.provider === 'none') {
      // Development mode: log to console
      console.log('📊 [Analytics Event]:', event.name, event.properties || {});
      return;
    }

    try {
      if (this.provider === 'plausible' && window.plausible) {
        window.plausible(event.name, { props: event.properties });
      } else if (this.provider === 'google' && window.gtag) {
        window.gtag('event', event.name, event.properties);
      }
    } catch (error) {
      console.error('Analytics tracking error:', error);
    }
  }

  trackPageView(path: string) {
    this.trackEvent({
      name: 'pageview',
      properties: { path },
    });
  }

  trackConversion(type: string, value?: number) {
    this.trackEvent({
      name: 'conversion',
      properties: {
        type,
        value: value || 0,
      },
    });
  }

  trackScroll(depth: number) {
    this.trackEvent({
      name: 'scroll_depth',
      properties: { depth },
    });
  }

  trackCTAClick(location: string, label: string) {
    this.trackEvent({
      name: 'cta_click',
      properties: {
        location,
        label,
      },
    });
  }
}

// Global analytics instance
export const analytics = new Analytics();

// Type declarations for global window object
declare global {
  interface Window {
    dataLayer: any[];
    gtag: (...args: any[]) => void;
    plausible: (event: string, options?: { props?: Record<string, any> }) => void;
  }
}
