const initMediaGallery = (gallery: HTMLElement) => {
  if (gallery.dataset.galleryReady === 'true') return;

  const stage = gallery.querySelector<HTMLElement>('[data-gallery-stage]');
  const slides = Array.from(gallery.querySelectorAll<HTMLElement>('[data-gallery-slide]'));
  const thumbnails = Array.from(gallery.querySelectorAll<HTMLButtonElement>('[data-gallery-thumbnail]'));
  const thumbnailsRail = gallery.querySelector<HTMLElement>('[data-gallery-thumbnails]');
  const currentLabel = gallery.querySelector<HTMLElement>('[data-gallery-current]');
  const previousButton = gallery.querySelector<HTMLButtonElement>('[data-gallery-previous]');
  const nextButton = gallery.querySelector<HTMLButtonElement>('[data-gallery-next]');
  const expandButton = gallery.querySelector<HTMLButtonElement>('[data-gallery-expand]');
  const dialog = gallery.querySelector<HTMLDialogElement>('[data-gallery-dialog]');
  const dialogImage = gallery.querySelector<HTMLImageElement>('[data-gallery-dialog-image]');
  const closeButton = gallery.querySelector<HTMLButtonElement>('[data-gallery-close]');

  if (!stage || slides.length === 0 || !currentLabel || !previousButton || !nextButton || !expandButton) return;
  gallery.dataset.galleryReady = 'true';

  let activeIndex = 0;
  let pointerStart = 0;

  const loadSlide = (index: number) => {
    const slide = slides[(index + slides.length) % slides.length];
    slide.querySelectorAll<HTMLImageElement>('[data-gallery-lazy-src]').forEach((image) => {
      if (!image.getAttribute('src')) image.src = image.dataset.galleryLazySrc ?? '';
    });
  };

  const show = (index: number, thumbnailBehavior: ScrollBehavior = 'smooth') => {
    activeIndex = (index + slides.length) % slides.length;
    [activeIndex - 1, activeIndex, activeIndex + 1].forEach(loadSlide);

    slides.forEach((slide, slideIndex) => {
      const active = slideIndex === activeIndex;
      if (active) slide.dataset.active = 'true';
      else delete slide.dataset.active;
      slide.setAttribute('aria-hidden', String(!active));
    });

    thumbnails.forEach((thumbnail, thumbnailIndex) => {
      if (thumbnailIndex === activeIndex) thumbnail.setAttribute('aria-current', 'true');
      else thumbnail.removeAttribute('aria-current');
    });

    currentLabel.textContent = String(activeIndex + 1).padStart(2, '0');
    const activeThumbnail = thumbnails[activeIndex];
    if (thumbnailsRail && activeThumbnail) {
      const centeredLeft = activeThumbnail.offsetLeft
        - (thumbnailsRail.clientWidth - activeThumbnail.offsetWidth) / 2;
      thumbnailsRail.scrollTo({
        left: Math.max(0, centeredLeft),
        behavior: thumbnailBehavior,
      });
    }
  };

  previousButton.addEventListener('click', () => show(activeIndex - 1));
  nextButton.addEventListener('click', () => show(activeIndex + 1));
  thumbnails.forEach((thumbnail, index) => thumbnail.addEventListener('click', () => show(index)));

  stage.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') show(activeIndex - 1);
    else if (event.key === 'ArrowRight') show(activeIndex + 1);
    else if (event.key === 'Home') show(0);
    else if (event.key === 'End') show(slides.length - 1);
    else return;
    event.preventDefault();
  });

  stage.addEventListener('pointerdown', (event) => {
    pointerStart = event.clientX;
  }, { passive: true });

  stage.addEventListener('pointerup', (event) => {
    const distance = event.clientX - pointerStart;
    if (Math.abs(distance) < 55) return;
    show(activeIndex + (distance < 0 ? 1 : -1));
  }, { passive: true });

  if (dialog && dialogImage && closeButton) {
    expandButton.addEventListener('click', () => {
      const slide = slides[activeIndex];
      dialogImage.src = slide.dataset.gallerySrc ?? '';
      dialogImage.alt = slide.dataset.galleryAlt ?? '';
      dialog.showModal();
    });
    closeButton.addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', (event) => {
      if (event.target === dialog) dialog.close();
    });
  }

  thumbnailsRail?.addEventListener('wheel', (event) => {
    if (Math.abs(event.deltaY) <= Math.abs(event.deltaX)) return;
    thumbnailsRail.scrollLeft += event.deltaY;
    event.preventDefault();
  }, { passive: false });

  show(0, 'auto');
};

const initMediaGalleries = () =>
  document.querySelectorAll<HTMLElement>('[data-media-gallery]').forEach(initMediaGallery);

document.addEventListener('astro:page-load', initMediaGalleries);
initMediaGalleries();
