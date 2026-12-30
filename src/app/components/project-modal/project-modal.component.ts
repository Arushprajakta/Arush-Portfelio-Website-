import {
  AfterViewInit,
  Component,
  ElementRef,
  effect,
  input,
  output,
  viewChild,
} from '@angular/core';
import { CONTACT_INFO } from '../../data/portfolio.data';
import { ProjectItem } from '../../models/portfolio.model';

@Component({
  selector: 'app-project-modal',
  template: `
    <dialog
      #dialogEl
      class="project-dialog"
      closedby="any"
      aria-labelledby="modal-title"
      (close)="onNativeClose()"
    >
      @if (project(); as p) {
        <div
          class="bg-surface text-ink rounded-[2rem] w-full overflow-hidden shadow-2xl border border-hairline-strong relative"
        >
          <!-- Textured Editorial Modal Header -->
          <div
            class="px-7 sm:px-8 pt-7 pb-6 border-b border-hairline relative"
            [class]="
              p.category === 'industrial'
                ? 'bg-mint motif-industrial'
                : p.category === 'embedded'
                  ? 'bg-peach motif-embedded'
                  : 'bg-lilac motif-academic'
            "
          >
            <form method="dialog">
              <button
                type="submit"
                aria-label="Close project details"
                class="absolute top-5 right-5 w-9 h-9 rounded-full bg-surface border border-hairline text-ink flex items-center justify-center hover:bg-ink hover:text-cream transition cursor-pointer"
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M18 6L6 18M6 6l12 12" />
                </svg>
              </button>
            </form>

            <div class="flex flex-wrap items-center gap-2 mb-3 pr-10">
              <span
                class="inline-block px-3 py-1 rounded-full bg-surface/90 border border-hairline font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-ink"
              >
                {{ p.tag }}
              </span>
              <span
                class="inline-block px-2.5 py-1 rounded-full bg-surface/90 border border-hairline font-mono text-[10px] font-medium text-softink"
              >
                {{ p.year }}
              </span>
            </div>

            <h2
              id="modal-title"
              class="font-display font-bold text-2xl sm:text-[1.9rem] text-ink pr-8 leading-tight tracking-[-0.02em]"
            >
              {{ p.title }}
            </h2>
          </div>

          <div class="p-7 sm:p-8 space-y-6">
            <p class="text-sm sm:text-[15px] text-softink leading-relaxed">{{ p.short }}</p>

            <!-- Spec Strip -->
            <div class="grid grid-cols-2 divide-x divide-hairline rounded-2xl bg-cream border border-hairline overflow-hidden text-xs">
              <div class="p-4">
                <span class="block font-mono text-[10px] text-muted uppercase tracking-[0.14em]">
                  Role
                </span>
                <span class="block text-ink font-semibold mt-1">{{ p.role }}</span>
              </div>
              <div class="p-4">
                <span class="block font-mono text-[10px] text-muted uppercase tracking-[0.14em]">
                  Domain
                </span>
                <span class="block text-ink font-semibold mt-1">{{ p.domain }}</span>
              </div>
            </div>

            <!-- Deliverables -->
            <div>
              <h3 class="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-sage mb-3">
                Key Contributions
              </h3>
              <ul class="space-y-2.5 text-sm text-ink">
                @for (point of p.points; track point) {
                  <li class="flex items-start gap-2.5 leading-relaxed">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" class="text-sage mt-1 shrink-0" aria-hidden="true">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    <span>{{ point }}</span>
                  </li>
                }
              </ul>
            </div>

            <!-- Tech Stack -->
            <div>
              <h3 class="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-cobalt mb-3">
                Technologies &amp; Hardware
              </h3>
              <div class="flex flex-wrap gap-1.5">
                @for (tech of p.techStack; track tech) {
                  <span
                    class="px-2.5 py-1 rounded-md bg-chip border border-hairline font-mono text-[11px] font-medium text-ink"
                  >
                    {{ tech }}
                  </span>
                }
              </div>
            </div>

            <div class="pt-5 border-t border-hairline flex flex-wrap gap-2.5">
              <a
                [href]="contact.primaryPhoneHref"
                class="inline-flex items-center gap-2 h-10 px-4 rounded-full bg-ink text-cream text-xs font-semibold hover:bg-sage hover:text-white transition"
              >
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                <span>Call to Discuss</span>
              </a>
              <a
                [href]="getWhatsappHref(p)"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center gap-2 h-10 px-4 rounded-full bg-[#1C8F49] text-white text-xs font-semibold hover:brightness-105 transition"
              >
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                </svg>
                <span>Discuss on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      }
    </dialog>
  `,
})
export class ProjectModalComponent implements AfterViewInit {
  readonly project = input<ProjectItem | null>(null);
  readonly closed = output<void>();

  private readonly dialogRef = viewChild.required<ElementRef<HTMLDialogElement>>('dialogEl');
  protected readonly contact = CONTACT_INFO;

  constructor() {
    effect(() => {
      const current = this.project();
      const dialog = this.dialogRef().nativeElement;
      if (current && !dialog.open) {
        dialog.showModal();
      } else if (!current && dialog.open) {
        dialog.close();
      }
    });
  }

  ngAfterViewInit(): void {
    const dialog = this.dialogRef().nativeElement;
    if (!('closedBy' in HTMLDialogElement.prototype)) {
      const outside = (e: PointerEvent) => {
        const r = dialog.getBoundingClientRect();
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      };
      let pressedOutside = false;
      dialog.addEventListener('pointerdown', (e) => {
        pressedOutside = outside(e);
      });
      dialog.addEventListener('pointerup', (e) => {
        if (pressedOutside && outside(e) && dialog.open) {
          dialog.close();
        }
      });
    }
  }

  protected getWhatsappHref(project: ProjectItem): string {
    const text = `Hello Arush, I'd like to discuss "${project.title}" from your portfolio.`;
    return `https://wa.me/${this.contact.whatsappNumber}?text=${encodeURIComponent(text)}`;
  }

  protected onNativeClose(): void {
    this.closed.emit();
  }
}
