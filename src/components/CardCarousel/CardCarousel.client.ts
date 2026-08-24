const initCardCarousel = (carousel: HTMLElement) => {
  if (carousel.dataset.carouselReady === 'true') return;

  const viewport = carousel.querySelector<HTMLElement>('[data-carousel-viewport]');
  const track = carousel.querySelector<HTMLElement>('[data-carousel-track]');
  const slides = Array.from(carousel.querySelectorAll<HTMLElement>('[data-carousel-slide]'));
  const dots = Array.from(carousel.querySelectorAll<HTMLButtonElement>('[data-carousel-dot]'));
  const previousButton = carousel.querySelector<HTMLButtonElement>('[data-carousel-previous]');
  const nextButton = carousel.querySelector<HTMLButtonElement>('[data-carousel-next]');

  if (!viewport || !track || !previousButton || !nextButton || slides.length === 0) return;
  carousel.dataset.carouselReady = 'true';

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let activeIndex = 0;
  let scrollFrame = 0;

  const slideLeft = (index: number) => slides[index].offsetLeft - track.offsetLeft;

  const getMaxIndex = () => {
    const maxScroll = Math.max(0, viewport.scrollWidth - viewport.clientWidth);
    return slides.reduce((closest, _slide, index) =>
      Math.abs(slideLeft(index) - maxScroll) < Math.abs(slideLeft(closest) - maxScroll)
        ? index
        : closest, 0);
  };

  const update = (index: number) => {
    const maxIndex = getMaxIndex();
    activeIndex = Math.max(0, Math.min(index, maxIndex));
    previousButton.disabled = activeIndex === 0;
    nextButton.disabled = activeIndex === maxIndex;

    dots.forEach((dot, dotIndex) => {
      dot.hidden = dotIndex > maxIndex;
      if (dotIndex === activeIndex) dot.setAttribute('aria-current', 'true');
      else dot.removeAttribute('aria-current');
    });
  };

  const goTo = (index: number) => {
    const nextIndex = Math.max(0, Math.min(index, getMaxIndex()));
    viewport.scrollTo({
      left: slideLeft(nextIndex),
      behavior: reducedMotion ? 'auto' : 'smooth',
    });
    update(nextIndex);
  };

  previousButton.addEventListener('click', () => goTo(activeIndex - 1));
  nextButton.addEventListener('click', () => goTo(activeIndex + 1));
  dots.forEach((dot, index) => dot.addEventListener('click', () => goTo(index)));

  viewport.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') goTo(activeIndex - 1);
    else if (event.key === 'ArrowRight') goTo(activeIndex + 1);
    else if (event.key === 'Home') goTo(0);
    else if (event.key === 'End') goTo(getMaxIndex());
    else return;
    event.preventDefault();
  });

  viewport.addEventListener('scroll', () => {
    cancelAnimationFrame(scrollFrame);
    scrollFrame = requestAnimationFrame(() => {
      const index = slides.reduce((closest, _slide, slideIndex) =>
        Math.abs(slideLeft(slideIndex) - viewport.scrollLeft) <
        Math.abs(slideLeft(closest) - viewport.scrollLeft)
          ? slideIndex
          : closest, 0);
      if (index !== activeIndex) update(index);
    });
  }, { passive: true });

  window.addEventListener('resize', () => update(activeIndex));
  update(0);
};

const initCardCarousels = () =>
  document.querySelectorAll<HTMLElement>('[data-card-carousel]').forEach(initCardCarousel);

document.addEventListener('astro:page-load', initCardCarousels);
initCardCarousels();
