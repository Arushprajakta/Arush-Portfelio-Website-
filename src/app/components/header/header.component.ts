import { AfterViewInit, Component, OnDestroy, inject } from '@angular/core';
import { CONTACT_INFO } from '../../data/portfolio.data';
import { ThemeService } from '../../services/theme.service';

@Component({
  selector: 'app-header',
  template: `
    <header
      class="sticky top-0 z-40 bg-cream/85 backdrop-blur-xl border-b border-hairline"
    >
      <div class="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        <a
          href="#top"
          class="group flex items-center gap-2.5 text-ink shrink-0"
          aria-label="Arush Nyayadhish home"
        >
          <span
            class="w-8 h-8 rounded-xl bg-sage-deep text-[#F6F1E9] font-display font-extrabold text-sm flex items-center justify-center relative shadow-sm ring-1 ring-white/10 transition group-hover:scale-105"
          >
            A
            <span
              class="w-2 h-2 rounded-full bg-coral-bright absolute -top-0.5 -right-0.5 ring-2 ring-cream"
              aria-hidden="true"
            ></span>
          </span>
          <span class="flex flex-col leading-none">
            <span class="font-display font-bold text-base tracking-tight text-ink">
              Arush Nyayadhish
            </span>
            <span class="font-mono text-[10px] tracking-[0.12em] uppercase text-muted hidden sm:block mt-0.5">
              VLSI · Embedded
            </span>
          </span>
        </a>

        <nav
          aria-label="Primary navigation"
          class="scrollspy-nav hidden lg:flex items-center gap-6 text-[13px] font-medium text-softink"
        >
          @for (item of navItems; track item.href) {
            <a [href]="item.href" class="hover:text-ink">{{ item.label }}</a>
          }
        </nav>

        <div class="flex items-center gap-2">
          <button
            type="button"
            (click)="theme.toggle()"
            class="w-9 h-9 rounded-full bg-surface border border-hairline text-ink flex items-center justify-center hover:border-hairline-strong transition cursor-pointer shrink-0"
            aria-label="Toggle color theme"
          >
            <span class="theme-icon-moon" aria-hidden="true">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
                <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
              </svg>
            </span>
            <span class="theme-icon-sun" aria-hidden="true">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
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
            class="hidden sm:inline-flex items-center gap-1.5 h-9 px-3.5 rounded-full bg-surface border border-hairline text-ink text-xs font-semibold hover:border-sage hover:text-sage transition"
          >
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
            </svg>
            <span>Call</span>
          </a>

          <a
            href="#contact"
            class="inline-flex items-center gap-1.5 h-9 px-4 rounded-full bg-ink text-cream text-xs font-semibold hover:bg-coral hover:text-white transition"
          >
            <span>Let's Talk</span>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </a>
        </div>
      </div>

      <nav
        aria-label="Mobile navigation"
        class="mobile-scrollspy lg:hidden flex items-center gap-1.5 overflow-x-auto px-4 pb-2.5 text-xs font-medium text-softink"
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

      <div class="scroll-progress-track" aria-hidden="true">
        <div class="scroll-progress-bar"></div>
      </div>
    </header>
  `,
})
export class HeaderComponent implements AfterViewInit, OnDestroy {
  protected readonly contact = CONTACT_INFO;
  protected readonly theme = inject(ThemeService);

  protected readonly navItems = [
    { href: '#about', label: 'Profile' },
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
