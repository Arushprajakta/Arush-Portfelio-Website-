import { AfterViewInit, Component, OnDestroy, inject } from '@angular/core';
import { CONTACT_INFO } from '../../data/portfolio.data';
import { ThemeService } from '../../services/theme.service';

@Component({
  selector: 'app-header',
  template: `
    <header
      class="sticky top-0 z-40 bg-cream/90 backdrop-blur-md border-b border-hairline"
    >
      <div class="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
        <a
          href="#top"
          class="font-display font-extrabold text-xl tracking-tight flex items-center gap-2 text-ink shrink-0"
        >
          <span class="w-3.5 h-3.5 rounded-full bg-coral inline-block" aria-hidden="true"></span>
          <span>Arush<span class="text-sage">.</span></span>
        </a>

        <nav
          aria-label="Primary navigation"
          class="scrollspy-nav hidden md:flex items-center gap-7 text-sm font-semibold text-softink"
        >
          @for (item of navItems; track item.href) {
            <a [href]="item.href" class="hover:text-ink">{{ item.label }}</a>
          }
        </nav>

        <div class="flex items-center gap-2">
          <button
            type="button"
            (click)="theme.toggle()"
            class="w-9 h-9 rounded-full bg-surface border border-hairline text-ink flex items-center justify-center hover:border-coral transition cursor-pointer shrink-0"
            aria-label="Toggle color theme"
          >
            <span class="theme-icon-moon" aria-hidden="true">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
              </svg>
            </span>
            <span class="theme-icon-sun" aria-hidden="true">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
              </svg>
            </span>
            <span class="visually-hidden">
              Switch to {{ theme.activeScheme() === 'dark' ? 'light' : 'dark' }} mode
            </span>
          </button>

          <a
            [href]="contact.primaryPhoneHref"
            class="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-sage text-white text-xs font-bold hover:opacity-90 transition"
          >
            <span>Call Now</span>
          </a>
          <a
            href="#contact"
            class="px-4 py-2 rounded-full bg-ink text-cream text-xs sm:text-sm font-bold hover:bg-coral hover:text-white transition"
          >
            Let's Talk
          </a>
        </div>
      </div>

      <nav
        aria-label="Mobile navigation"
        class="mobile-scrollspy md:hidden flex items-center gap-2 overflow-x-auto px-4 pb-2.5 text-xs font-semibold text-softink"
      >
        @for (item of navItems; track item.href) {
          <a
            [href]="item.href"
            class="shrink-0 px-3 py-1 rounded-full bg-surface border border-hairline hover:border-ink transition"
          >
            {{ item.label }}
          </a>
        }
      </nav>
    </header>
  `,
})
export class HeaderComponent implements AfterViewInit, OnDestroy {
  protected readonly contact = CONTACT_INFO;
  protected readonly theme = inject(ThemeService);

  protected readonly navItems = [
    { href: '#about', label: 'About' },
    { href: '#capabilities', label: 'Focus' },
    { href: '#experience', label: 'Experience' },
    { href: '#projects', label: 'Projects' },
    { href: '#skills', label: 'Skills' },
    { href: '#credentials', label: 'Credentials' },
  ];

  private observer: IntersectionObserver | null = null;
  private scrollEndHandler: (() => void) | null = null;

  ngAfterViewInit(): void {
    if (typeof window === 'undefined' || typeof document === 'undefined') {
      return;
    }

    const supportsScrollTargetGroup =
      typeof CSS !== 'undefined' &&
      typeof CSS.supports === 'function' &&
      CSS.supports('scroll-target-group: auto');

    const desktopLinks = Array.from(
      document.querySelectorAll<HTMLAnchorElement>('nav.scrollspy-nav a')
    );
    const mobileLinks = Array.from(
      document.querySelectorAll<HTMLAnchorElement>('nav.mobile-scrollspy a')
    );
    const allLinks = [...desktopLinks, ...mobileLinks];

    if (supportsScrollTargetGroup) {
      const syncAriaCurrent = () => {
        const currentDesktop = document.querySelector<HTMLAnchorElement>(
          'nav.scrollspy-nav a:target-current'
        );
        const currentHref = currentDesktop?.getAttribute('href');
        for (const link of allLinks) {
          const isCurrent = !!currentHref && link.getAttribute('href') === currentHref;
          link.setAttribute('aria-current', isCurrent ? 'true' : 'false');
        }
      };
      syncAriaCurrent();
      this.scrollEndHandler = syncAriaCurrent;
      document.addEventListener('scrollend', syncAriaCurrent);
      return;
    }

    if (typeof IntersectionObserver !== 'undefined') {
      const sections = Array.from(document.querySelectorAll<HTMLElement>('main section[id]'));
      this.observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              const id = entry.target.getAttribute('id');
              for (const link of allLinks) {
                const isActive = link.getAttribute('href') === `#${id}`;
                link.classList.toggle('target-current', isActive);
                link.setAttribute('aria-current', isActive ? 'true' : 'false');
              }
            }
          }
        },
        { rootMargin: '-45% 0px -45% 0px', threshold: 0 }
      );
      for (const section of sections) {
        this.observer.observe(section);
      }
    }
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
    if (this.scrollEndHandler) {
      document.removeEventListener('scrollend', this.scrollEndHandler);
    }
  }
}
