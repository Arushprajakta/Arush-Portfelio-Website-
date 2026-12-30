import { Component } from '@angular/core';
import { CONTACT_INFO } from '../../data/portfolio.data';

@Component({
  selector: 'app-header',
  template: `
    <header class="sticky top-0 z-40 bg-cream/90 backdrop-blur-md border-b border-ink/10">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <a
          href="#top"
          class="font-display font-extrabold text-xl tracking-tight flex items-center gap-2"
        >
          <span class="w-3.5 h-3.5 rounded-full bg-coral inline-block" aria-hidden="true"></span>
          <span>Arush<span class="text-sage">.</span></span>
        </a>

        <nav aria-label="Primary navigation" class="hidden md:flex items-center gap-7 text-sm font-semibold text-softink">
          @for (item of navItems; track item.href) {
            <a [href]="item.href" class="hover:text-ink transition">{{ item.label }}</a>
          }
        </nav>

        <div class="flex items-center gap-2">
          <a
            [href]="contact.primaryPhoneHref"
            class="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-sage text-white text-xs font-bold hover:bg-ink transition"
          >
            <span>Call Now</span>
          </a>
          <a
            href="#contact"
            class="px-4 py-2 rounded-full bg-ink text-cream text-xs sm:text-sm font-bold hover:bg-coral transition"
          >
            Let's Talk
          </a>
        </div>
      </div>

      <nav
        aria-label="Mobile navigation"
        class="md:hidden flex items-center gap-2 overflow-x-auto px-4 pb-2.5 text-xs font-semibold text-softink"
      >
        @for (item of navItems; track item.href) {
          <a
            [href]="item.href"
            class="shrink-0 px-3 py-1 rounded-full bg-white border border-ink/10 hover:border-ink"
          >
            {{ item.label }}
          </a>
        }
      </nav>
    </header>
  `,
})
export class HeaderComponent {
  protected readonly contact = CONTACT_INFO;
  protected readonly navItems = [
    { href: '#about', label: 'About' },
    { href: '#experience', label: 'Experience' },
    { href: '#projects', label: 'Projects' },
    { href: '#skills', label: 'Skills' },
    { href: '#credentials', label: 'Credentials' },
  ];
}
