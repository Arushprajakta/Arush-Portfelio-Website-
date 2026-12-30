import { Component, HostListener, signal } from '@angular/core';
import { CONTACT_INFO } from '../../data/portfolio.data';

@Component({
  selector: 'app-quick-bar',
  template: `
    <!-- Floating Mobile Quick-Contact Bar -->
    <div
      class="md:hidden fixed bottom-4 inset-x-4 z-30 flex items-center justify-center pointer-events-none"
    >
      <div
        class="pointer-events-auto flex items-center gap-2 px-3 py-2 rounded-full bg-surface/95 backdrop-blur-md border border-hairline shadow-xl"
      >
        <a
          [href]="contact.primaryPhoneHref"
          class="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-sage text-white text-xs font-bold"
        >
          <span aria-hidden="true">📞</span>
          <span>Call</span>
        </a>
        <a
          [href]="whatsappHref"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#25D366] text-[#111111] text-xs font-bold"
        >
          <span aria-hidden="true">💬</span>
          <span>WhatsApp</span>
        </a>
        @if (showTop()) {
          <button
            type="button"
            (click)="scrollToTop()"
            aria-label="Scroll back to top"
            class="w-9 h-9 rounded-full bg-cream border border-hairline text-ink font-bold text-sm flex items-center justify-center cursor-pointer"
          >
            ↑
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
        class="hidden md:flex fixed bottom-6 right-6 z-30 w-11 h-11 rounded-full bg-ink text-cream shadow-lg hover:bg-coral hover:text-white transition items-center justify-center font-bold text-lg cursor-pointer animate-in"
      >
        ↑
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
