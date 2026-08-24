const DURATION = 1_600;

const easeOutCubic = (progress: number) => 1 - (1 - progress) ** 3;

const initStats = (section: HTMLElement) => {
  if (section.dataset.statsReady === 'true') return;
  section.dataset.statsReady = 'true';

  const counters = [...section.querySelectorAll<HTMLElement>('[data-counter-value]')];
  if (!counters.length || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const locale = section.dataset.locale === 'en' ? 'en-US' : 'ru-RU';
  const formatter = new Intl.NumberFormat(locale);

  counters.forEach((counter) => {
    counter.textContent = `0${counter.dataset.counterSuffix ?? ''}`;
  });

  const animate = (counter: HTMLElement, startedAt: number) => {
    const target = Number(counter.dataset.counterValue);
    const suffix = counter.dataset.counterSuffix ?? '';

    const step = (now: number) => {
      const progress = Math.min(1, (now - startedAt) / DURATION);
      const value = Math.round(target * easeOutCubic(progress));
      counter.textContent = `${formatter.format(value)}${suffix}`;

      if (progress < 1) requestAnimationFrame(step);
    };

    requestAnimationFrame(step);
  };

  const play = () => {
    const startedAt = performance.now();
    counters.forEach((counter) => animate(counter, startedAt));
  };

  if (!('IntersectionObserver' in window)) {
    play();
    return;
  }

  const observer = new IntersectionObserver(
    ([entry]) => {
      if (!entry?.isIntersecting) return;
      observer.disconnect();
      play();
    },
    { threshold: 0.25 },
  );

  observer.observe(section);
};

const initStatsSections = () =>
  document.querySelectorAll<HTMLElement>('[data-stats]').forEach(initStats);

document.addEventListener('astro:page-load', initStatsSections);
initStatsSections();
