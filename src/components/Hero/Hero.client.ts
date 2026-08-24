const TYPE_DELAY = 55;
const ERASE_DELAY = 35;
const HOLD_DELAY = 1_300;
const NEXT_PHRASE_DELAY = 350;

const startTypewriter = (element: HTMLElement) => {
  if (element.dataset.typewriterReady === 'true') return;

  const phrases = JSON.parse(element.dataset.phrases ?? '[]') as string[];
  if (!phrases.length) return;

  element.dataset.typewriterReady = 'true';

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    element.textContent = phrases[0];
    return;
  }

  let phraseIndex = 0;
  let characterIndex = 0;
  let isTyping = true;
  let timer: number;

  const step = () => {
    if (document.hidden) {
      timer = window.setTimeout(step, 300);
      return;
    }

    const phrase = phrases[phraseIndex];
    characterIndex += isTyping ? 1 : -1;
    element.textContent = phrase.slice(0, characterIndex);

    if (isTyping && characterIndex === phrase.length) {
      isTyping = false;
      timer = window.setTimeout(step, HOLD_DELAY);
      return;
    }

    if (!isTyping && characterIndex === 0) {
      isTyping = true;
      phraseIndex = (phraseIndex + 1) % phrases.length;
      timer = window.setTimeout(step, NEXT_PHRASE_DELAY);
      return;
    }

    timer = window.setTimeout(step, isTyping ? TYPE_DELAY : ERASE_DELAY);
  };

  element.textContent = '';
  step();

  document.addEventListener('astro:before-swap', () => window.clearTimeout(timer), {
    once: true,
  });
};

const initTypewriters = () =>
  document.querySelectorAll<HTMLElement>('[data-hero-typewriter]').forEach(startTypewriter);

const enforceBackgroundVideoState = () => {
  document.querySelectorAll<HTMLVideoElement>('.hero__video').forEach((video) => {
    video.defaultMuted = true;
    video.muted = true;
  });
};

document.addEventListener('astro:after-swap', enforceBackgroundVideoState);
document.addEventListener('astro:page-load', initTypewriters);
document.addEventListener('astro:page-load', enforceBackgroundVideoState);
initTypewriters();
enforceBackgroundVideoState();
