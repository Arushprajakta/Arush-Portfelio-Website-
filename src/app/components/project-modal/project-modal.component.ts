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
          class="bg-surface text-ink rounded-[2rem] w-full p-7 sm:p-8 shadow-2xl border border-hairline relative"
        >
          <form method="dialog">
            <button
              type="submit"
              aria-label="Close project details"
              class="absolute top-5 right-5 w-9 h-9 rounded-full bg-cream border border-hairline font-bold text-ink hover:bg-coral hover:text-white hover:border-coral transition cursor-pointer"
            >
              ✕
            </button>
          </form>

          <div class="flex flex-wrap items-center gap-2 mb-3 pr-10">
            <span
              class="inline-block px-3 py-1 rounded-full bg-peach text-coral text-xs font-bold uppercase tracking-wide"
            >
              {{ p.tag }}
            </span>
            <span
              class="inline-block px-3 py-1 rounded-full bg-cream text-softink text-xs font-semibold border border-hairline"
            >
              {{ p.year }}
            </span>
          </div>

          <h2 id="modal-title" class="font-display font-extrabold text-2xl sm:text-3xl text-ink pr-8 leading-snug">
            {{ p.title }}
          </h2>
          <p class="mt-3 text-sm text-softink leading-relaxed">{{ p.short }}</p>

          <!-- Case-study metadata -->
          <div class="grid grid-cols-2 gap-3 mt-5 p-4 rounded-2xl bg-cream border border-hairline text-xs">
            <div>
              <span class="block text-softink uppercase tracking-wider font-semibold">Role</span>
              <span class="block text-ink font-bold mt-0.5">{{ p.role }}</span>
            </div>
            <div>
              <span class="block text-softink uppercase tracking-wider font-semibold">Domain</span>
              <span class="block text-ink font-bold mt-0.5">{{ p.domain }}</span>
            </div>
          </div>

          <!-- Key deliverables -->
          <div class="mt-5">
            <h3 class="text-xs font-bold uppercase tracking-widest text-sage mb-2.5">
              Key Contributions &amp; Highlights
            </h3>
            <ul class="space-y-2 text-sm text-ink">
              @for (point of p.points; track point) {
                <li class="flex items-start gap-2.5">
                  <span class="text-sage font-bold mt-0.5" aria-hidden="true">✓</span>
                  <span>{{ point }}</span>
                </li>
              }
            </ul>
          </div>

          <!-- Tech stack tags -->
          <div class="mt-5">
            <h3 class="text-xs font-bold uppercase tracking-widest text-cobalt mb-2.5">
              Technologies &amp; Hardware
            </h3>
            <div class="flex flex-wrap gap-1.5">
              @for (tech of p.techStack; track tech) {
                <span
                  class="px-2.5 py-1 rounded-full bg-cream border border-hairline text-[11px] font-semibold text-ink"
                >
                  {{ tech }}
                </span>
              }
            </div>
          </div>

          <div class="mt-7 pt-5 border-t border-hairline flex flex-wrap gap-2.5">
            <a
              [href]="contact.primaryPhoneHref"
              class="px-4 py-2.5 rounded-full bg-sage text-white text-xs font-bold hover:opacity-90 transition"
            >
              Call to Discuss
            </a>
            <a
              [href]="getWhatsappHref(p)"
              target="_blank"
              rel="noopener noreferrer"
              class="px-4 py-2.5 rounded-full bg-[#25D366] text-[#111111] text-xs font-bold hover:brightness-95 transition"
            >
              Discuss on WhatsApp
            </a>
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
