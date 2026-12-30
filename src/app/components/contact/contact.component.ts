import { Component, effect, inject, input, output, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { CONTACT_INFO, SOCIAL_LINKS } from '../../data/portfolio.data';

type SubmitState = 'idle' | 'submitting' | 'success' | 'error';

@Component({
  selector: 'app-contact',
  imports: [ReactiveFormsModule],
  template: `
    <section
      id="contact"
      tabindex="-1"
      class="contact-obsidian text-contact-text rounded-[1.75rem] sm:rounded-[2.25rem] p-5 sm:p-8 lg:p-12 border border-white/10"
    >
      <div class="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        <div class="lg:col-span-5 space-y-6 min-w-0">
          <div>
            <span class="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-marigold">
              07 / Connect
            </span>
            <h2 class="font-display font-bold text-3xl sm:text-[2.35rem] leading-[1.1] tracking-[-0.025em] mt-2">
              Let's build something dependable.
            </h2>
            <p class="text-white/70 text-sm leading-relaxed mt-3">
              Open to embedded systems roles, industrial SCADA &amp; PLC integration, hardware
              prototyping, and technical collaborations.
            </p>
          </div>

          <div class="space-y-2.5">
            <a
              [href]="contact.primaryPhoneHref"
              class="flex items-center justify-between p-4 rounded-2xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 transition group"
            >
              <div class="flex items-center gap-3.5">
                <span class="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center text-[#9AE0C8] shrink-0" aria-hidden="true">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                </span>
                <div>
                  <p class="font-mono text-[10px] uppercase tracking-[0.12em] text-white/55">
                    Primary Mobile
                  </p>
                  <p class="font-semibold text-[15px] text-white">{{ contact.primaryPhoneDisplay }}</p>
                </div>
              </div>
              <span class="font-mono text-[11px] font-semibold text-white/70 group-hover:text-marigold transition">
                Call →
              </span>
            </a>

            <a
              [href]="contact.altPhoneHref"
              class="flex items-center justify-between p-4 rounded-2xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 transition group"
            >
              <div class="flex items-center gap-3.5">
                <span class="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center text-[#9AE0C8] shrink-0" aria-hidden="true">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <rect x="5" y="2" width="14" height="20" rx="2" ry="2" />
                    <line x1="12" y1="18" x2="12.01" y2="18" />
                  </svg>
                </span>
                <div>
                  <p class="font-mono text-[10px] uppercase tracking-[0.12em] text-white/55">
                    Alternate Mobile
                  </p>
                  <p class="font-semibold text-[15px] text-white">{{ contact.altPhoneDisplay }}</p>
                </div>
              </div>
              <span class="font-mono text-[11px] font-semibold text-white/70 group-hover:text-marigold transition">
                Call →
              </span>
            </a>

            <a
              [href]="whatsappHref"
              target="_blank"
              rel="noopener noreferrer"
              class="flex items-center justify-between p-4 rounded-2xl bg-[#1C8F49]/95 hover:bg-[#1FA052] text-white transition group border border-white/10"
            >
              <div class="flex items-center gap-3.5">
                <span class="w-9 h-9 rounded-xl bg-white/15 flex items-center justify-center shrink-0" aria-hidden="true">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                  </svg>
                </span>
                <div>
                  <p class="font-mono text-[10px] uppercase tracking-[0.12em] text-white/75">
                    Instant Message
                  </p>
                  <p class="font-semibold text-[15px]">Chat on WhatsApp</p>
                </div>
              </div>
              <span class="font-mono text-[11px] font-semibold text-white/90">
                Open ↗
              </span>
            </a>

            <button
              type="button"
              (click)="copyEmail()"
              class="w-full text-left flex items-center justify-between p-4 rounded-2xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 transition cursor-pointer group"
            >
              <div class="flex items-center gap-3 min-w-0">
                <span class="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center text-[#FFB09D] shrink-0" aria-hidden="true">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <rect x="2" y="4" width="20" height="16" rx="2" />
                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                  </svg>
                </span>
                <div class="min-w-0">
                  <p class="font-mono text-[10px] uppercase tracking-[0.12em] text-white/55">
                    Direct Email
                  </p>
                  <p class="font-semibold text-xs sm:text-sm text-white break-all">{{ contact.email }}</p>
                </div>
              </div>
              <span class="font-mono text-[11px] font-semibold text-white/70 group-hover:text-coral-bright transition shrink-0 ml-2">
                Copy
              </span>
            </button>
          </div>

          @if (socialLinks.length > 0) {
            <div class="pt-3 border-t border-white/10 flex flex-wrap items-center gap-2">
              @for (link of socialLinks; track link.id) {
                <a
                  [href]="link.url"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/[0.06] hover:bg-white/[0.14] border border-white/10 text-xs font-medium text-white/90 transition"
                >
                  <span>{{ link.label }}</span>
                  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <path d="M7 17L17 7M7 7h10v10" />
                  </svg>
                </a>
              }
            </div>
          }
        </div>

        <form
          [formGroup]="form"
          name="contact"
          method="POST"
          action="/"
          data-netlify="true"
          netlify-honeypot="bot-field"
          aria-labelledby="inquiry-heading"
          novalidate
          (ngSubmit)="onSubmit()"
          class="lg:col-span-7 bg-surface text-ink rounded-2xl sm:rounded-3xl p-5 sm:p-8 space-y-5 border border-hairline-strong shadow-2xl min-w-0"
        >
          <input type="hidden" name="form-name" value="contact" />

          <!-- Accessible spam honeypot -->
          <div class="visually-hidden" aria-hidden="true">
            <label for="bot-field">Leave this field empty</label>
            <input
              id="bot-field"
              name="bot-field"
              type="text"
              formControlName="botField"
              tabindex="-1"
              autocomplete="off"
            />
          </div>

          <div class="pb-4 border-b border-hairline">
            <h3 id="inquiry-heading" class="font-display font-bold text-2xl tracking-[-0.015em]">
              Send an Inquiry
            </h3>
            <p class="text-xs text-softink mt-1">
              Delivered directly via <strong class="font-semibold text-ink">Netlify Forms</strong>.
              Fields marked <span aria-hidden="true">*</span> are required.
            </p>
          </div>

          <div class="grid sm:grid-cols-2 gap-4">
            <div>
              <label class="block text-xs font-semibold text-ink mb-1.5" for="senderName">
                Your Name <span aria-hidden="true">*</span>
              </label>
              <input
                id="senderName"
                name="name"
                type="text"
                formControlName="name"
                autocomplete="name"
                enterkeyhint="next"
                required
                placeholder="e.g., Rohan Kulkarni"
                [attr.aria-invalid]="showError('name') ? 'true' : null"
                [attr.aria-describedby]="showError('name') ? 'name-error' : null"
                class="w-full min-h-[46px] px-4 py-2.5 rounded-xl bg-cream border border-hairline focus:outline-none focus:border-coral focus-visible:ring-2 focus-visible:ring-coral/30 text-base sm:text-sm text-ink transition"
              />
              @if (showError('name')) {
                <p id="name-error" class="mt-1.5 text-xs font-medium text-coral">
                  Please enter your name (at least 2 characters).
                </p>
              }
            </div>

            <div>
              <label class="block text-xs font-semibold text-ink mb-1.5" for="senderEmail">
                Your Email <span aria-hidden="true">*</span>
              </label>
              <input
                id="senderEmail"
                name="email"
                type="email"
                formControlName="email"
                autocomplete="email"
                autocorrect="off"
                autocapitalize="none"
                spellcheck="false"
                enterkeyhint="next"
                required
                placeholder="you@company.com"
                [attr.aria-invalid]="showError('email') ? 'true' : null"
                [attr.aria-describedby]="showError('email') ? 'email-error' : null"
                class="w-full min-h-[46px] px-4 py-2.5 rounded-xl bg-cream border border-hairline focus:outline-none focus:border-coral focus-visible:ring-2 focus-visible:ring-coral/30 text-base sm:text-sm text-ink transition"
              />
              @if (showError('email')) {
                <p id="email-error" class="mt-1.5 text-xs font-medium text-coral">
                  Please enter a valid email address.
                </p>
              }
            </div>
          </div>

          <div>
            <label class="block text-xs font-semibold text-ink mb-1.5" for="inquirySubject">
              Subject / Module <span aria-hidden="true">*</span>
            </label>
            <input
              id="inquirySubject"
              name="subject"
              type="text"
              formControlName="subject"
              enterkeyhint="next"
              required
              placeholder="e.g., Industrial SCADA / Embedded Project"
              [attr.aria-invalid]="showError('subject') ? 'true' : null"
              [attr.aria-describedby]="showError('subject') ? 'subject-error' : null"
              class="w-full min-h-[46px] px-4 py-2.5 rounded-xl bg-cream border border-hairline focus:outline-none focus:border-coral focus-visible:ring-2 focus-visible:ring-coral/30 text-base sm:text-sm text-ink transition"
            />
            @if (showError('subject')) {
              <p id="subject-error" class="mt-1.5 text-xs font-medium text-coral">
                Please enter a brief subject.
              </p>
            }
          </div>

          <div>
            <label class="block text-xs font-semibold text-ink mb-1.5" for="inquiryMessage">
              Message <span aria-hidden="true">*</span>
            </label>
            <textarea
              id="inquiryMessage"
              name="message"
              rows="4"
              formControlName="message"
              required
              placeholder="Share your project requirements or inquiry details..."
              [attr.aria-invalid]="showError('message') ? 'true' : null"
              [attr.aria-describedby]="showError('message') ? 'message-error' : null"
              class="w-full px-4 py-3 rounded-xl bg-cream border border-hairline focus:outline-none focus:border-coral focus-visible:ring-2 focus-visible:ring-coral/30 text-base sm:text-sm text-ink transition"
            ></textarea>
            @if (showError('message')) {
              <p id="message-error" class="mt-1.5 text-xs font-medium text-coral">
                Please share a short message (at least 10 characters).
              </p>
            }
          </div>

          @if (submitState() === 'success') {
            <div
              role="status"
              aria-live="polite"
              class="p-4 rounded-2xl bg-mint text-ink text-sm font-medium border border-hairline flex items-center gap-2.5"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" class="text-sage shrink-0" aria-hidden="true">
                <polyline points="20 6 9 17 4 12" />
              </svg>
              <span>Thanks for reaching out! Your inquiry has been received.</span>
            </div>
          }

          @if (submitState() === 'error') {
            <div
              role="status"
              aria-live="polite"
              class="p-4 rounded-2xl bg-peach text-ink text-xs space-y-2 border border-hairline"
            >
              <p class="font-semibold text-coral">
                Direct form submission isn't active on local preview yet.
              </p>
              <p class="text-softink">
                Once deployed on <strong class="text-ink">Netlify</strong>, submissions go straight
                to your Netlify dashboard. Meanwhile, use one of these quick options:
              </p>
              <div class="flex flex-wrap gap-2 pt-1">
                <a
                  [href]="mailtoFallbackHref()"
                  class="px-3.5 py-1.5 rounded-full bg-ink text-cream font-semibold"
                >
                  Open Email Draft
                </a>
                <a
                  [href]="whatsappHref"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="px-3.5 py-1.5 rounded-full bg-[#1C8F49] text-white font-semibold"
                >
                  Send via WhatsApp
                </a>
              </div>
            </div>
          }

          <div class="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="submit"
              [disabled]="submitState() === 'submitting'"
              class="inline-flex items-center gap-2 min-h-[46px] px-6 rounded-full bg-coral text-white font-semibold text-sm hover:opacity-92 transition disabled:opacity-60 cursor-pointer shadow-sm"
            >
              @if (submitState() === 'submitting') {
                <span>Sending...</span>
              } @else {
                <span>Send Inquiry</span>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              }
            </button>
            <a
              [href]="whatsappHref"
              target="_blank"
              rel="noopener noreferrer"
              class="min-h-[46px] inline-flex items-center px-5 rounded-full bg-chip border border-hairline text-ink font-semibold text-sm hover:border-hairline-strong transition"
            >
              Or WhatsApp
            </a>
          </div>
        </form>
      </div>
    </section>
  `,
})
export class ContactComponent {
  readonly prefill = input<{ subject: string; message: string; nonce: number } | null>(null);
  readonly toastRequested = output<string>();

  private readonly fb = inject(FormBuilder);
  protected readonly contact = CONTACT_INFO;
  protected readonly socialLinks = SOCIAL_LINKS;
  protected readonly submitState = signal<SubmitState>('idle');
  protected readonly submittedOnce = signal(false);

  constructor() {
    effect(() => {
      const data = this.prefill();
      if (!data) return;
      this.form.patchValue({
        subject: data.subject,
        message: data.message,
      });
      this.submitState.set('idle');
      setTimeout(() => document.getElementById('senderName')?.focus(), 350);
    });
  }

  protected readonly whatsappHref = `https://wa.me/${this.contact.whatsappNumber}?text=${encodeURIComponent(
    'Hello Arush, I would like to discuss an inquiry with you.'
  )}`;

  protected readonly form = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email]],
    subject: ['', [Validators.required, Validators.minLength(3)]],
    message: ['', [Validators.required, Validators.minLength(10)]],
    botField: [''],
  });

  protected showError(field: 'name' | 'email' | 'subject' | 'message'): boolean {
    const control = this.form.controls[field];
    return control.invalid && (control.touched || this.submittedOnce());
  }

  protected mailtoFallbackHref(): string {
    const { name, email, subject, message } = this.form.getRawValue();
    const body = `Hello Arush,\n\n${message}\n\n---\nFrom: ${name}\nEmail: ${email}`;
    return `mailto:${this.contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  protected async onSubmit(): Promise<void> {
    this.submittedOnce.set(true);

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      const firstInvalid = document.querySelector<HTMLElement>(
        '#contact form [aria-invalid="true"]'
      );
      firstInvalid?.focus();
      return;
    }

    const { name, email, subject, message, botField } = this.form.getRawValue();
    if (botField) {
      this.submitState.set('success');
      return;
    }

    this.submitState.set('submitting');

    const payload = new URLSearchParams({
      'form-name': 'contact',
      name: name.trim(),
      email: email.trim(),
      subject: subject.trim(),
      message: message.trim(),
    });

    try {
      const response = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: payload.toString(),
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      this.submitState.set('success');
      this.submittedOnce.set(false);
      this.form.reset();
      this.toastRequested.emit('Inquiry sent successfully!');
    } catch {
      this.submitState.set('error');
    }
  }

  protected copyEmail(): void {
    const email = this.contact.email;
    const fallbackCopy = () => {
      const ta = document.createElement('textarea');
      ta.value = email;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand('copy');
        this.toastRequested.emit(`Copied: ${email}`);
      } catch {
        this.toastRequested.emit(`Email: ${email}`);
      }
      document.body.removeChild(ta);
    };

    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(email).then(
        () => this.toastRequested.emit(`Copied: ${email}`),
        fallbackCopy
      );
    } else {
      fallbackCopy();
    }
  }
}
