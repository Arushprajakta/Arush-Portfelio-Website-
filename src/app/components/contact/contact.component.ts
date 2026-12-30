import { Component, inject, output, signal } from '@angular/core';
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
      class="bg-contact-panel text-contact-text rounded-[2.25rem] p-8 sm:p-12 border border-hairline"
    >
      <div class="grid lg:grid-cols-12 gap-10 items-start">
        <div class="lg:col-span-5 space-y-6">
          <div>
            <span class="text-xs font-bold uppercase tracking-widest text-marigold">
              07 / Connect
            </span>
            <h2 class="font-display font-extrabold text-3xl sm:text-4xl mt-2">
              Let's Build Something Dependable.
            </h2>
            <p class="text-contact-text/75 text-sm mt-3 leading-relaxed">
              Open to embedded systems engineering, industrial SCADA/PLC integration, hardware
              prototyping, and client inquiries. Tap any number on Android or iOS to place a direct
              voice call.
            </p>
          </div>

          <div class="space-y-3">
            <a
              [href]="contact.primaryPhoneHref"
              class="flex items-center justify-between p-4 rounded-2xl bg-white/10 hover:bg-sage transition group"
            >
              <div>
                <p class="text-xs text-contact-text/70">Primary Mobile (Tap to Call)</p>
                <p class="font-bold text-base">{{ contact.primaryPhoneDisplay }}</p>
              </div>
              <span
                class="px-3 py-1 rounded-full bg-white text-[#1A1A1A] text-xs font-bold group-hover:bg-marigold"
              >
                Call
              </span>
            </a>

            <a
              [href]="contact.altPhoneHref"
              class="flex items-center justify-between p-4 rounded-2xl bg-white/10 hover:bg-sage transition group"
            >
              <div>
                <p class="text-xs text-contact-text/70">Alternate Mobile (Tap to Call)</p>
                <p class="font-bold text-base">{{ contact.altPhoneDisplay }}</p>
              </div>
              <span
                class="px-3 py-1 rounded-full bg-white text-[#1A1A1A] text-xs font-bold group-hover:bg-marigold"
              >
                Call
              </span>
            </a>

            <a
              [href]="whatsappHref"
              target="_blank"
              rel="noopener noreferrer"
              class="flex items-center justify-between p-4 rounded-2xl bg-[#25D366] text-[#111111] hover:brightness-95 transition"
            >
              <div>
                <p class="text-xs font-semibold text-[#111111]/80">Instant Messaging</p>
                <p class="font-bold text-base">Connect on WhatsApp Chat</p>
              </div>
              <span class="px-3 py-1 rounded-full bg-[#111111] text-white text-xs font-bold">
                Chat
              </span>
            </a>

            <button
              type="button"
              (click)="copyEmail()"
              class="w-full text-left flex items-center justify-between p-4 rounded-2xl bg-white/10 hover:bg-coral transition cursor-pointer"
            >
              <div>
                <p class="text-xs text-contact-text/70">Direct Email (Click to Copy)</p>
                <p class="font-bold text-sm sm:text-base break-all">{{ contact.email }}</p>
              </div>
              <span class="px-3 py-1 rounded-full bg-white text-[#1A1A1A] text-xs font-bold shrink-0">
                Copy
              </span>
            </button>
          </div>

          @if (socialLinks.length > 0) {
            <div class="pt-2">
              <p class="text-xs font-semibold uppercase tracking-widest text-contact-text/60 mb-2.5">
                Profiles &amp; Links
              </p>
              <div class="flex flex-wrap gap-2">
                @for (link of socialLinks; track link.id) {
                  <a
                    [href]="link.url"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-contact-text text-xs font-bold transition"
                  >
                    <span>{{ link.label }}</span>
                    <span aria-hidden="true">↗</span>
                  </a>
                }
              </div>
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
          class="lg:col-span-7 bg-surface text-ink rounded-3xl p-6 sm:p-8 space-y-4 border border-hairline"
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

          <div>
            <h3 id="inquiry-heading" class="font-display font-bold text-2xl">Send an Inquiry</h3>
            <p class="text-xs text-softink mt-1">
              Powered by <strong>Netlify Forms</strong> — messages are delivered directly without
              needing to open your email app. Fields marked <span aria-hidden="true">*</span> are
              required.
            </p>
          </div>

          <div class="grid sm:grid-cols-2 gap-4">
            <div>
              <label class="block text-xs font-bold mb-1.5" for="senderName">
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
                class="w-full min-h-[48px] px-4 py-2.5 rounded-xl bg-cream border border-hairline focus:outline-none focus-visible:ring-2 focus-visible:ring-coral text-base sm:text-sm text-ink"
              />
              @if (showError('name')) {
                <p id="name-error" class="mt-1 text-xs font-semibold text-coral">
                  Please enter your name (at least 2 characters).
                </p>
              }
            </div>

            <div>
              <label class="block text-xs font-bold mb-1.5" for="senderEmail">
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
                class="w-full min-h-[48px] px-4 py-2.5 rounded-xl bg-cream border border-hairline focus:outline-none focus-visible:ring-2 focus-visible:ring-coral text-base sm:text-sm text-ink"
              />
              @if (showError('email')) {
                <p id="email-error" class="mt-1 text-xs font-semibold text-coral">
                  Please enter a valid email address.
                </p>
              }
            </div>
          </div>

          <div>
            <label class="block text-xs font-bold mb-1.5" for="inquirySubject">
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
              class="w-full min-h-[48px] px-4 py-2.5 rounded-xl bg-cream border border-hairline focus:outline-none focus-visible:ring-2 focus-visible:ring-coral text-base sm:text-sm text-ink"
            />
            @if (showError('subject')) {
              <p id="subject-error" class="mt-1 text-xs font-semibold text-coral">
                Please enter a brief subject.
              </p>
            }
          </div>

          <div>
            <label class="block text-xs font-bold mb-1.5" for="inquiryMessage">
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
              class="w-full px-4 py-2.5 rounded-xl bg-cream border border-hairline focus:outline-none focus-visible:ring-2 focus-visible:ring-coral text-base sm:text-sm text-ink"
            ></textarea>
            @if (showError('message')) {
              <p id="message-error" class="mt-1 text-xs font-semibold text-coral">
                Please share a short message (at least 10 characters).
              </p>
            }
          </div>

          @if (submitState() === 'success') {
            <div
              role="status"
              aria-live="polite"
              class="p-4 rounded-2xl bg-mint text-ink text-sm font-semibold border border-hairline"
            >
              ✓ Thanks for reaching out! Your inquiry has been sent successfully.
            </div>
          }

          @if (submitState() === 'error') {
            <div
              role="status"
              aria-live="polite"
              class="p-4 rounded-2xl bg-peach text-ink text-xs font-medium space-y-2 border border-hairline"
            >
              <p class="font-bold text-coral">
                Direct form submission isn't active on this local preview yet.
              </p>
              <p>
                Once deployed on <strong>Netlify</strong>, Netlify Forms handles submissions
                automatically. For now, you can send this draft via email or WhatsApp:
              </p>
              <div class="flex flex-wrap gap-2 pt-1">
                <a
                  [href]="mailtoFallbackHref()"
                  class="px-3.5 py-1.5 rounded-full bg-ink text-cream font-bold"
                >
                  Open Email Draft
                </a>
                <a
                  [href]="whatsappHref"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="px-3.5 py-1.5 rounded-full bg-[#25D366] text-[#111111] font-bold"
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
              class="min-h-[48px] px-6 py-3 rounded-full bg-coral text-white font-bold text-sm hover:opacity-90 transition disabled:opacity-60 cursor-pointer"
            >
              @if (submitState() === 'submitting') {
                Sending...
              } @else {
                Send Inquiry →
              }
            </button>
            <a
              [href]="whatsappHref"
              target="_blank"
              rel="noopener noreferrer"
              class="min-h-[48px] inline-flex items-center px-5 py-3 rounded-full bg-mint text-ink font-bold text-sm hover:bg-sage hover:text-white transition"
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
  readonly toastRequested = output<string>();

  private readonly fb = inject(FormBuilder);
  protected readonly contact = CONTACT_INFO;
  protected readonly socialLinks = SOCIAL_LINKS;
  protected readonly submitState = signal<SubmitState>('idle');
  protected readonly submittedOnce = signal(false);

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
