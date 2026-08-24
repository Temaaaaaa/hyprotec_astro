const initAccordionSection = (list: HTMLElement) => {
  if (list.dataset.accordionReady === 'true') return;
  list.dataset.accordionReady = 'true';

  const items = Array.from(list.querySelectorAll<HTMLDetailsElement>('.accordion-section__item'));
  const animations = new WeakMap<HTMLDetailsElement, Animation>();
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const closeItem = (item: HTMLDetailsElement) => {
    if (!item.open) return;

    const reveal = item.querySelector<HTMLElement>('.accordion-section__reveal');
    if (!reveal || reduceMotion) {
      item.open = false;
      return;
    }

    animations.get(item)?.cancel();
    const animation = reveal.animate(
      [
        { height: `${reveal.getBoundingClientRect().height}px`, opacity: 1 },
        { height: '0px', opacity: 0 },
      ],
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
    items.forEach((otherItem) => {
      if (otherItem !== item) closeItem(otherItem);
    });

    const reveal = item.querySelector<HTMLElement>('.accordion-section__reveal');
    item.open = true;
    if (!reveal || reduceMotion) return;

    animations.get(item)?.cancel();
    const animation = reveal.animate(
      [
        { height: '0px', opacity: 0 },
        { height: `${reveal.scrollHeight}px`, opacity: 1 },
      ],
      { duration: 440, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' },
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

const initAccordionSections = () =>
  document.querySelectorAll<HTMLElement>('[data-accordion-section]').forEach(initAccordionSection);

document.addEventListener('astro:page-load', initAccordionSections);
initAccordionSections();
