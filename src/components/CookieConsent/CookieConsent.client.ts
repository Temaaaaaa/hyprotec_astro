// Cookie consent + Yandex Metrica (ported from the legacy CookieConsent.js / yandex-metrika.js).
// The banner is persisted across ClientRouter navigations, so this module runs once per full page load.

type Consent = 'accepted' | 'declined';
type YandexMetrika = ((...args: unknown[]) => void) & { a?: unknown[][]; l?: number };

declare global {
  interface Window {
    ym?: YandexMetrika;
  }
}

export {};

const STORAGE_KEY = 'cookie:consent';
const CONSENT_DAYS = 180;

const readConsent = (): Consent | null => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;

    const { value, exp } = JSON.parse(raw) as { value?: Consent; exp?: number };
    if (!value || Date.now() > Number(exp)) {
      localStorage.removeItem(STORAGE_KEY);
      return null;
    }

    return value;
  } catch {
    return null;
  }
};

const saveConsent = (value: Consent) => {
  try {
    const exp = Date.now() + CONSENT_DAYS * 24 * 60 * 60 * 1000;
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ value, exp }));
  } catch {
    // Storage can be unavailable (private mode); consent then lasts for this page view only.
  }
};

let metrikaLoaded = false;

const loadMetrika = (id: number, productionHosts: string[]) => {
  if (metrikaLoaded || !id) return;
  if (!productionHosts.includes(window.location.hostname)) {
    console.info('Yandex Metrika is disabled outside production.');
    return;
  }
  metrikaLoaded = true;

  const src = `https://mc.yandex.ru/metrika/tag.js?id=${id}`;
  const ym: YandexMetrika = window.ym ?? function (...args: unknown[]) {
    (ym.a = ym.a || []).push(args);
  };
  ym.l = Date.now();
  window.ym = ym;

  if (!Array.from(document.scripts).some((script) => script.src === src)) {
    const script = document.createElement('script');
    script.async = true;
    script.src = src;
    document.head.append(script);
  }

  ym(id, 'init', {
    ssr: true,
    webvisor: true,
    clickmap: true,
    ecommerce: 'dataLayer',
    referrer: document.referrer,
    url: location.href,
    accurateTrackBounce: true,
    trackLinks: true,
  });

  // ClientRouter swaps pages without a full reload: report each navigation as a hit.
  let lastUrl = location.href;
  document.addEventListener('astro:page-load', () => {
    if (location.href === lastUrl) return;
    window.ym?.(id, 'hit', location.href, { referer: lastUrl, title: document.title });
    lastUrl = location.href;
  });
};

const initCookieConsent = () => {
  const banner = document.querySelector<HTMLElement>('[data-cookie-consent]');
  if (!banner || banner.dataset.consentReady === 'true') return;
  banner.dataset.consentReady = 'true';

  const metrikaId = Number(banner.dataset.metrikaId);
  const productionHosts = (banner.dataset.productionHosts ?? '').split(',').filter(Boolean);
  const enableAnalytics = () => loadMetrika(metrikaId, productionHosts);

  const consent = readConsent();
  if (consent === 'accepted') {
    enableAnalytics();
    return;
  }
  if (consent === 'declined') return;

  const close = () => {
    banner.classList.remove('is-visible');
    window.setTimeout(() => {
      banner.hidden = true;
    }, 220);
  };

  banner.querySelector('[data-cookie-accept]')?.addEventListener('click', () => {
    saveConsent('accepted');
    enableAnalytics();
    close();
  });

  banner.querySelector('[data-cookie-decline]')?.addEventListener('click', () => {
    saveConsent('declined');
    close();
  });

  banner.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;
    saveConsent('declined');
    close();
  });

  banner.hidden = false;
  requestAnimationFrame(() => banner.classList.add('is-visible'));
};

initCookieConsent();
