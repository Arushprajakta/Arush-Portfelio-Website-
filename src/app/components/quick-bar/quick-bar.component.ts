import { Component, HostListener, signal } from '@angular/core';
import { CONTACT_INFO } from '../../data/portfolio.data';

@Component({
  selector: 'app-quick-bar',
  template: `
    <!-- Floating Mobile Quick-Contact Bar (respects iOS/Android safe-area insets) -->
    <div
      class="md:hidden fixed inset-x-0 z-30 flex items-center justify-center pointer-events-none safe-px"
      style="bottom: calc(0.875rem + env(safe-area-inset-bottom));"
    >
      <div
        class="pointer-events-auto flex items-center gap-1.5 sm:gap-2 px-2.5 py-2 rounded-full bg-surface/95 backdrop-blur-xl border border-hairline-strong shadow-2xl max-w-full"
      >
        <a
          [href]="contact.primaryPhoneHref"
          class="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-sage text-white text-xs font-semibold"
        >
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
          </svg>
          <span>Call</span>
        </a>
        <a
          [href]="whatsappHref"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#1F9E50] text-white text-xs font-semibold"
        >
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
          </svg>
          <span>WhatsApp</span>
        </a>
        @if (showTop()) {
          <button
            type="button"
            (click)="scrollToTop()"
            aria-label="Scroll back to top"
            class="w-9 h-9 rounded-full bg-chip border border-hairline text-ink flex items-center justify-center cursor-pointer"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M12 19V5M5 12l7-7 7 7" />
            </svg>
          </button>
        }
      </div>
    </div>

    <!-- Desktop Back-to-Top Button -->
    @if (showTop()) {
      <button
        type="button"
        (click)="scrollToTop()"
        aria-label="Scroll back to top"
        class="hidden md:flex fixed bottom-6 right-6 z-30 w-11 h-11 rounded-full bg-surface border border-hairline-strong text-ink shadow-xl hover:bg-ink hover:text-cream hover:border-ink transition items-center justify-center cursor-pointer animate-in"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M12 19V5M5 12l7-7 7 7" />
        </svg>
      </button>
    }
  `,
})
export class QuickBarComponent {
  protected readonly contact = CONTACT_INFO;
  protected readonly showTop = signal(false);

  protected readonly whatsappHref = `https://wa.me/${this.contact.whatsappNumber}?text=${encodeURIComponent(
    'Hello Arush, I visited your portfolio website and would like to connect.'
  )}`;

  @HostListener('window:scroll')
  onScroll(): void {
    this.showTop.set(window.scrollY > 360);
  }

  protected scrollToTop(): void {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
