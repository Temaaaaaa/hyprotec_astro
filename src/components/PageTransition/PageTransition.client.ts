const transitionWindow = window as Window & {
  __hyprotecPageTransitionReady?: boolean;
  __hyprotecPageTransitionTimer?: number;
};

if (!transitionWindow.__hyprotecPageTransitionReady) {
  transitionWindow.__hyprotecPageTransitionReady = true;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const getOverlay = () => document.querySelector<HTMLElement>('[data-page-transition]');
  const wait = (duration: number) => new Promise<void>((resolve) => window.setTimeout(resolve, duration));

  const resetOverlay = () => {
    const overlay = getOverlay();

    if (!overlay) return;

    overlay.dataset.state = 'idle';
    overlay.setAttribute('aria-hidden', 'true');
  };

  document.addEventListener('astro:before-preparation', (event) => {
    const overlay = getOverlay();

    if (!overlay) return;

    window.clearTimeout(transitionWindow.__hyprotecPageTransitionTimer);
    overlay.dataset.state = 'entering';
    overlay.setAttribute('aria-hidden', 'false');

    if (reducedMotion.matches) return;

    const originalLoader = event.loader;

    event.loader = async () => {
      try {
        await Promise.all([originalLoader(), wait(300)]);
      } catch (error) {
        resetOverlay();
        throw error;
      }
    };
  });

  document.addEventListener('astro:after-swap', () => {
    const overlay = getOverlay();

    if (!overlay) return;

    if (reducedMotion.matches) {
      resetOverlay();
      return;
    }

    requestAnimationFrame(() => {
      overlay.dataset.state = 'leaving';
    });

    transitionWindow.__hyprotecPageTransitionTimer = window.setTimeout(resetOverlay, 300);
  });

  window.addEventListener('pageshow', (event) => {
    if (event.persisted) resetOverlay();
  });
}
