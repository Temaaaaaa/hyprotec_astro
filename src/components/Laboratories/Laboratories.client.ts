const initLaboratories = (root: HTMLElement) => {
  if (root.dataset.laboratoriesReady === 'true') return;
  root.dataset.laboratoriesReady = 'true';

  const titles = [...root.querySelectorAll<HTMLElement>('[data-laboratories-title]')];
  const panels = [...root.querySelectorAll<HTMLElement>('[data-laboratories-panel]')];
  const previous = root.querySelector<HTMLButtonElement>('[data-laboratories-previous]');
  const next = root.querySelector<HTMLButtonElement>('[data-laboratories-next]');
  const current = root.querySelector<HTMLElement>('[data-laboratories-current]');

  if (!previous || !next || !current || titles.length !== panels.length || panels.length < 2) return;

  let activeIndex = 0;
  let transitionTimer = 0;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const show = (nextIndex: number) => {
    window.clearTimeout(transitionTimer);

    const normalizedIndex = (nextIndex + panels.length) % panels.length;
    if (normalizedIndex === activeIndex) return;

    const outgoingTitle = titles[activeIndex];
    const outgoingPanel = panels[activeIndex];
    const incomingTitle = titles[normalizedIndex];
    const incomingPanel = panels[normalizedIndex];
    const delay = reducedMotion ? 0 : 170;

    outgoingTitle.classList.add('is-leaving');
    outgoingPanel.classList.add('is-leaving');

    transitionTimer = window.setTimeout(() => {
      outgoingTitle.hidden = true;
      outgoingPanel.hidden = true;
      outgoingTitle.classList.remove('is-active', 'is-leaving');
      outgoingPanel.classList.remove('is-active', 'is-leaving');

      incomingTitle.hidden = false;
      incomingPanel.hidden = false;
      incomingTitle.classList.add('is-entering');
      incomingPanel.classList.add('is-entering');
      activeIndex = normalizedIndex;
      current.textContent = String(activeIndex + 1).padStart(2, '0');

      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          incomingTitle.classList.remove('is-entering');
          incomingPanel.classList.remove('is-entering');
          incomingTitle.classList.add('is-active');
          incomingPanel.classList.add('is-active');
        });
      });
    }, delay);
  };

  previous.addEventListener('click', () => show(activeIndex - 1));
  next.addEventListener('click', () => show(activeIndex + 1));
  root.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') show(activeIndex - 1);
    else if (event.key === 'ArrowRight') show(activeIndex + 1);
    else return;

    event.preventDefault();
  });
};

const initAllLaboratories = () =>
  document.querySelectorAll<HTMLElement>('[data-laboratories]').forEach(initLaboratories);

document.addEventListener('astro:page-load', initAllLaboratories);
initAllLaboratories();
