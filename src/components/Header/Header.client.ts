const MOBILE_QUERY = '(max-width: 770.98px)';
const LANGUAGE_SCROLL_KEY = 'hyprotec:language-scroll-position';

interface LanguageScrollState {
  sectionId?: string;
  sectionOffset: number;
  absoluteY: number;
}

const getDocumentTop = (element: Element) =>
  element.getBoundingClientRect().top + window.scrollY;

const getLanguageScrollState = (): LanguageScrollState => {
  const headerHeight =
    document.querySelector<HTMLElement>('[data-header]')?.offsetHeight ?? 0;
  const markerY = window.scrollY + headerHeight + 1;
  const sections = [...document.querySelectorAll<HTMLElement>('main section[id]')];
  const currentSection = sections.reduce<HTMLElement | undefined>(
    (current, section) => (getDocumentTop(section) <= markerY ? section : current),
    undefined,
  );

  return {
    sectionId: currentSection?.id,
    sectionOffset: currentSection ? window.scrollY - getDocumentTop(currentSection) : 0,
    absoluteY: window.scrollY,
  };
};

const storeLanguageScrollState = (state: LanguageScrollState) => {
  try {
    sessionStorage.setItem(LANGUAGE_SCROLL_KEY, JSON.stringify(state));
  } catch {
    // Navigation should still work when storage is unavailable.
  }
};

const rememberLanguageScrollPosition = (event: MouseEvent) => {
  const target = event.target;
  if (!(target instanceof Element)) return;

  const link = target.closest<HTMLAnchorElement>('[data-language-switch]');
  if (!link) return;

  const nextUrl = new URL(link.href, window.location.href);
  if (nextUrl.pathname === window.location.pathname) return;

  const mobileMenuIsOpen = Boolean(
    link.closest<HTMLElement>('[data-header-overlay]')?.classList.contains('is-active'),
  );
  if (mobileMenuIsOpen) return;

  storeLanguageScrollState(getLanguageScrollState());
};

const restoreLanguageScrollPosition = () => {
  let serializedState: string | null = null;

  try {
    serializedState = sessionStorage.getItem(LANGUAGE_SCROLL_KEY);
    sessionStorage.removeItem(LANGUAGE_SCROLL_KEY);
  } catch {
    return;
  }

  if (!serializedState) return;

  let state: LanguageScrollState;
  try {
    state = JSON.parse(serializedState) as LanguageScrollState;
  } catch {
    return;
  }

  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      const section = state.sectionId ? document.getElementById(state.sectionId) : null;
      const targetY = section
        ? getDocumentTop(section) + state.sectionOffset
        : state.absoluteY;

      const previousScrollBehavior = document.documentElement.style.scrollBehavior;
      document.documentElement.style.scrollBehavior = 'auto';
      window.scrollTo({ top: Math.max(0, targetY), behavior: 'auto' });
      document.documentElement.style.scrollBehavior = previousScrollBehavior;
    });
  });
};

document.addEventListener('click', rememberLanguageScrollPosition, { capture: true });
document.addEventListener('astro:page-load', restoreLanguageScrollPosition);

class HeaderController {
  readonly root: HTMLElement;
  readonly overlay: HTMLElement;
  readonly burger: HTMLButtonElement;
  readonly mobileMedia = window.matchMedia(MOBILE_QUERY);
  readonly abortController = new AbortController();
  scrollStateBeforePanel?: LanguageScrollState;

  constructor(root: HTMLElement) {
    const overlay = root.querySelector<HTMLElement>('[data-header-overlay]');
    const burger = root.querySelector<HTMLButtonElement>('[data-header-burger]');

    if (!overlay || !burger) {
      throw new Error('Header markup is incomplete.');
    }

    this.root = root;
    this.overlay = overlay;
    this.burger = burger;

    this.bindEvents();
    this.syncViewportState();
  }

  get isPanelOpen() {
    return this.overlay.classList.contains('is-active');
  }

  get submenuItems() {
    return this.root.querySelectorAll<HTMLElement>('[data-header-submenu-item]');
  }

  openPanel() {
    this.overlay.classList.add('is-active');
    this.burger.classList.add('is-active');
    this.overlay.inert = false;
    document.documentElement.classList.add('is-lock');
    this.burger.setAttribute('aria-expanded', 'true');
    this.burger.setAttribute('aria-label', this.burger.dataset.closeLabel ?? 'Close menu');
  }

  closePanel({ restoreFocus = false } = {}) {
    this.overlay.classList.remove('is-active');
    this.burger.classList.remove('is-active');
    document.documentElement.classList.remove('is-lock');
    this.burger.setAttribute('aria-expanded', 'false');
    this.burger.setAttribute('aria-label', this.burger.dataset.openLabel ?? 'Open menu');
    this.closeAllSubmenus();

    if (this.mobileMedia.matches) {
      this.overlay.inert = true;
    }

    if (restoreFocus) {
      this.burger.focus();
    }
  }

  closeAllSubmenus(except?: HTMLElement) {
    this.submenuItems.forEach((item) => {
      if (item === except) return;
      this.setSubmenuState(item, false);
    });
  }

  setSubmenuState(item: HTMLElement, open: boolean) {
    item.classList.toggle('is-open', open);
    item
      .querySelectorAll<HTMLElement>('[data-header-submenu-trigger]')
      .forEach((trigger) => trigger.setAttribute('aria-expanded', String(open)));

    const toggle = item.querySelector<HTMLButtonElement>('[data-header-submenu-toggle]');
    if (toggle) {
      const label = open ? toggle.dataset.closeLabel : toggle.dataset.openLabel;
      if (label) toggle.setAttribute('aria-label', label);
    }
  }

  toggleSubmenu(item: HTMLElement) {
    const willOpen = !item.classList.contains('is-open');
    this.closeAllSubmenus(willOpen ? item : undefined);
    this.setSubmenuState(item, willOpen);
  }

  syncViewportState = () => {
    if (this.mobileMedia.matches) {
      this.overlay.inert = !this.isPanelOpen;
      return;
    }

    this.overlay.inert = false;
    this.closePanel();
  };

  onBurgerClick = () => {
    if (this.isPanelOpen) {
      this.closePanel();
    } else {
      this.scrollStateBeforePanel = getLanguageScrollState();
      this.openPanel();
    }
  };

  onDocumentClick = (event: MouseEvent) => {
    const target = event.target;
    if (!(target instanceof Element)) return;

    const submenuToggle = target.closest<HTMLElement>('[data-header-submenu-toggle]');
    if (submenuToggle && this.root.contains(submenuToggle)) {
      event.preventDefault();
      const item = submenuToggle.closest<HTMLElement>('[data-header-submenu-item]');
      if (item) this.toggleSubmenu(item);
      return;
    }

    const submenuTrigger = target.closest<HTMLElement>('[data-header-submenu-trigger]');
    if (submenuTrigger && this.root.contains(submenuTrigger) && this.mobileMedia.matches) {
      event.preventDefault();
      const item = submenuTrigger.closest<HTMLElement>('[data-header-submenu-item]');
      if (item) this.toggleSubmenu(item);
      return;
    }

    const navigationLink = target.closest<HTMLAnchorElement>('[data-header-navigation-link]');
    if (navigationLink && this.root.contains(navigationLink) && this.isPanelOpen) {
      if (navigationLink.matches('[data-language-switch]') && this.scrollStateBeforePanel) {
        const nextUrl = new URL(navigationLink.href, window.location.href);
        if (nextUrl.pathname !== window.location.pathname) {
          storeLanguageScrollState(this.scrollStateBeforePanel);
        }
      }
      this.scrollStateBeforePanel = undefined;
      this.closePanel();
      return;
    }

    if (!target.closest('[data-header-submenu-item]')) {
      this.closeAllSubmenus();
    }
  };

  onKeydown = (event: KeyboardEvent) => {
    if (event.key !== 'Escape') return;

    const shouldRestoreFocus = this.isPanelOpen;
    this.closePanel({ restoreFocus: shouldRestoreFocus });
    this.closeAllSubmenus();
  };

  bindEvents() {
    const { signal } = this.abortController;

    this.burger.addEventListener('click', this.onBurgerClick, { signal });
    document.addEventListener('click', this.onDocumentClick, { signal });
    document.addEventListener('keydown', this.onKeydown, { signal });
    this.mobileMedia.addEventListener('change', this.syncViewportState, { signal });
    window.addEventListener('hashchange', () => this.closePanel(), { signal });
    window.addEventListener('popstate', () => this.closePanel(), { signal });
  }

  destroy() {
    this.abortController.abort();
    document.documentElement.classList.remove('is-lock');
  }
}

let controllers: HeaderController[] = [];

const initHeaders = () => {
  document.querySelectorAll<HTMLElement>('[data-header]').forEach((header) => {
    if (header.dataset.headerReady === 'true') return;
    header.dataset.headerReady = 'true';
    controllers.push(new HeaderController(header));
  });
};

document.addEventListener('astro:before-swap', () => {
  controllers.forEach((controller) => controller.destroy());
  controllers = [];
});
document.addEventListener('astro:page-load', initHeaders);
initHeaders();
