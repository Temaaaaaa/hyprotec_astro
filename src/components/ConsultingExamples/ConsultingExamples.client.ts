const initExamplesGallery = (gallery: HTMLElement) => {
  if (gallery.dataset.galleryReady === 'true') return;

  const slides = Array.from(gallery.querySelectorAll<HTMLElement>('[data-gallery-slide]'));
  const thumbs = Array.from(gallery.querySelectorAll<HTMLButtonElement>('[data-gallery-thumb]'));
  const previousButton = gallery.querySelector<HTMLButtonElement>('[data-gallery-previous]');
  const nextButton = gallery.querySelector<HTMLButtonElement>('[data-gallery-next]');
  const currentLabel = gallery.querySelector<HTMLElement>('[data-gallery-current]');
  const dialog = gallery.querySelector<HTMLDialogElement>('[data-gallery-dialog]');
  const lightboxImage = gallery.querySelector<HTMLImageElement>('[data-lightbox-image]');
  const lightboxTitle = gallery.querySelector<HTMLElement>('[data-lightbox-title]');
  const lightboxViewport = gallery.querySelector<HTMLElement>('[data-lightbox-viewport]');
  const zoomLabel = gallery.querySelector<HTMLElement>('[data-lightbox-zoom]');
  const zoomOutButton = gallery.querySelector<HTMLButtonElement>('[data-lightbox-zoom-out]');
  const zoomInButton = gallery.querySelector<HTMLButtonElement>('[data-lightbox-zoom-in]');

  if (!previousButton || !nextButton || !dialog || !lightboxImage || slides.length === 0) return;
  gallery.dataset.galleryReady = 'true';

  let activeIndex = 0;
  let zoom = 1;

  const updateZoom = (value: number) => {
    zoom = Math.max(1, Math.min(3, value));
    lightboxImage.style.width = zoom === 1 ? '' : `${zoom * 100}%`;
    lightboxImage.classList.toggle('is-zoomed', zoom > 1);
    if (zoomLabel) zoomLabel.textContent = `${Math.round(zoom * 100)}%`;
    if (zoomOutButton) zoomOutButton.disabled = zoom === 1;
    if (zoomInButton) zoomInButton.disabled = zoom === 3;
    if (zoom === 1 && lightboxViewport) lightboxViewport.scrollTo({ top: 0, left: 0 });
  };

  const setSlide = (index: number) => {
    activeIndex = Math.max(0, Math.min(index, slides.length - 1));
    slides.forEach((slide, slideIndex) => {
      slide.hidden = slideIndex !== activeIndex;
      if (slideIndex === activeIndex) {
        slide.animate(
          [{ opacity: 0, transform: 'translateX(12px)' }, { opacity: 1, transform: 'translateX(0)' }],
          { duration: 320, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' },
        );
      }
    });
    thumbs.forEach((thumb, thumbIndex) => {
      if (thumbIndex === activeIndex) thumb.setAttribute('aria-current', 'true');
      else thumb.removeAttribute('aria-current');
    });
    previousButton.disabled = activeIndex === 0;
    nextButton.disabled = activeIndex === slides.length - 1;
    if (currentLabel) currentLabel.textContent = String(activeIndex + 1).padStart(2, '0');
  };

  const openLightbox = () => {
    const slideImage = slides[activeIndex].querySelector<HTMLImageElement>('img');
    const slideTitle = slides[activeIndex].querySelector<HTMLHeadingElement>('h3');
    if (!slideImage) return;
    lightboxImage.src = slideImage.currentSrc || slideImage.src;
    lightboxImage.alt = slideImage.alt;
    if (lightboxTitle) lightboxTitle.textContent = slideTitle?.textContent ?? slideImage.alt;
    updateZoom(1);
    dialog.showModal();
  };

  previousButton.addEventListener('click', () => setSlide(activeIndex - 1));
  nextButton.addEventListener('click', () => setSlide(activeIndex + 1));
  thumbs.forEach((thumb, index) => thumb.addEventListener('click', () => setSlide(index)));
  slides.forEach((slide) => slide.querySelector('[data-gallery-open]')?.addEventListener('click', openLightbox));

  gallery.querySelector('[data-lightbox-close]')?.addEventListener('click', () => dialog.close());
  gallery.querySelector('[data-lightbox-reset]')?.addEventListener('click', () => updateZoom(1));
  zoomOutButton?.addEventListener('click', () => updateZoom(zoom - 0.5));
  zoomInButton?.addEventListener('click', () => updateZoom(zoom + 0.5));

  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });

  dialog.addEventListener('close', () => updateZoom(1));
  gallery.addEventListener('keydown', (event) => {
    if (dialog.open) return;
    if (event.key === 'ArrowLeft') setSlide(activeIndex - 1);
    else if (event.key === 'ArrowRight') setSlide(activeIndex + 1);
  });
};

const initExamplesGalleries = () =>
  document.querySelectorAll<HTMLElement>('[data-examples-gallery]').forEach(initExamplesGallery);

document.addEventListener('astro:page-load', initExamplesGalleries);
initExamplesGalleries();
