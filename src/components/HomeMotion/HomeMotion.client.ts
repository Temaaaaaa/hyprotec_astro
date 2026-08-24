const ITEM_SELECTOR = '[data-motion-item]';
const HEADER_SELECTOR = '.section-header';
const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

type MotionVariant = 'up' | 'left' | 'right' | 'scale';

interface MotionGroup {
  selector: string;
  variant?: MotionVariant;
}

const groups: MotionGroup[] = [
  { selector: '.about-lead', variant: 'scale' },
  { selector: '.about-detail', variant: 'up' },
  { selector: '.about-center-card', variant: 'up' },
  { selector: '.about-patent', variant: 'right' },
  { selector: '.video-tour__player', variant: 'scale' },
  { selector: '.feature-card', variant: 'up' },
  { selector: '.stat-card', variant: 'up' },
  { selector: '.values .card-carousel', variant: 'up' },
  { selector: '.service-card', variant: 'up' },
  { selector: '.equipment__content', variant: 'left' },
  { selector: '.equipment__media', variant: 'right' },
  { selector: '.equipment-point', variant: 'up' },
  { selector: '.tco__comparison', variant: 'up' },
  { selector: '.tco__notes', variant: 'up' },
  { selector: '.tco-card', variant: 'up' },
  { selector: '.trust__marquee', variant: 'scale' },
  { selector: '.contact-office', variant: 'up' },
];

const finishItem = (element: HTMLElement, delay: number) => {
  window.setTimeout(() => {
    if (!element.isConnected) return;
    element.removeAttribute('data-motion-item');
    element.removeAttribute('data-motion');
    element.classList.remove('is-motion-visible');
    element.style.removeProperty('--motion-index');
  }, 950 + delay);
};

const revealImmediately = (root: HTMLElement) => {
  root.querySelectorAll<HTMLElement>(`${ITEM_SELECTOR}, ${HEADER_SELECTOR}`).forEach((element) => {
    element.classList.add('is-motion-visible', 'is-motion-complete');
    element.removeAttribute('data-motion-item');
    element.removeAttribute('data-motion');
  });
  root.querySelector<HTMLElement>('.hero')?.classList.add('is-motion-visible');
};

const initHomeMotion = () => {
  const root = document.querySelector<HTMLElement>('[data-home-motion]');
  if (!root || root.dataset.motionReady === 'true') return;
  root.dataset.motionReady = 'true';

  if (reduceMotion() || !('IntersectionObserver' in window)) {
    document.documentElement.classList.remove('motion-enabled');
    revealImmediately(root);
    return;
  }

  groups.forEach(({ selector, variant = 'up' }) => {
    root.querySelectorAll<HTMLElement>(selector).forEach((element, index) => {
      element.dataset.motionItem = '';
      element.dataset.motion = variant;
      element.style.setProperty('--motion-index', String(index % 5));
    });
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const element = entry.target as HTMLElement;
        element.classList.add('is-motion-visible');
        observer.unobserve(element);

        if (element.matches(ITEM_SELECTOR)) {
          const index = Number(element.style.getPropertyValue('--motion-index')) || 0;
          finishItem(element, Math.min(index * 65, 260));
        } else {
          window.setTimeout(() => element.classList.add('is-motion-complete'), 950);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -8% 0px' },
  );

  root.querySelectorAll<HTMLElement>(`${ITEM_SELECTOR}, ${HEADER_SELECTOR}`).forEach((element) => observer.observe(element));

  const hero = root.querySelector<HTMLElement>('.hero');
  if (hero) requestAnimationFrame(() => requestAnimationFrame(() => hero.classList.add('is-motion-visible')));
};

initHomeMotion();
document.addEventListener('astro:page-load', initHomeMotion);
