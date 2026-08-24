const initServiceCenterAccordion = (list: HTMLElement) => {
  if (list.dataset.serviceAccordionReady === 'true') return;
  list.dataset.serviceAccordionReady = 'true';

  const items = Array.from(list.querySelectorAll<HTMLDetailsElement>('.calibration-service__item'));
  const animations = new WeakMap<HTMLDetailsElement, Animation>();
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const closeItem = (item: HTMLDetailsElement) => {
    if (!item.open) return;
    const reveal = item.querySelector<HTMLElement>('.calibration-service__reveal');
    if (!reveal || reducedMotion) {
      item.open = false;
      return;
    }

    animations.get(item)?.cancel();
    const animation = reveal.animate(
      [{ height: `${reveal.getBoundingClientRect().height}px`, opacity: 1 }, { height: '0px', opacity: 0 }],
      { duration: 320, easing: 'cubic-bezier(0.4, 0, 0.2, 1)' },
    );
    animations.set(item, animation);
    animation.addEventListener('finish', () => {
      if (animations.get(item) !== animation) return;
      item.open = false;
      animations.delete(item);
    });
  };

  const openItem = (item: HTMLDetailsElement) => {
    items.forEach((other) => {
      if (other !== item) closeItem(other);
    });
    const reveal = item.querySelector<HTMLElement>('.calibration-service__reveal');
    item.open = true;
    if (!reveal || reducedMotion) return;

    animations.get(item)?.cancel();
    const animation = reveal.animate(
      [{ height: '0px', opacity: 0 }, { height: `${reveal.scrollHeight}px`, opacity: 1 }],
      { duration: 480, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' },
    );
    animations.set(item, animation);
    animation.addEventListener('finish', () => {
      if (animations.get(item) === animation) animations.delete(item);
    });
  };

  items.forEach((item) => {
    item.querySelector('summary')?.addEventListener('click', (event) => {
      event.preventDefault();
      item.open ? closeItem(item) : openItem(item);
    });
  });
};

const initServiceCenterAccordions = () =>
  document.querySelectorAll<HTMLElement>('[data-service-center-accordion]').forEach(initServiceCenterAccordion);

document.addEventListener('astro:page-load', initServiceCenterAccordions);
initServiceCenterAccordions();
