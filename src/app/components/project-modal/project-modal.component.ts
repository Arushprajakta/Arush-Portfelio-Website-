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
      attr.closedby="any"
      aria-labelledby="modal-title"
      (close)="onNativeClose()"
    >
      @if (project(); as p) {
        <div class="bg-white rounded-[2rem] w-full p-7 sm:p-8 shadow-2xl relative">
          <form method="dialog">
            <button
              type="submit"
              aria-label="Close project details"
              class="absolute top-5 right-5 w-9 h-9 rounded-full bg-cream font-bold text-ink hover:bg-coral hover:text-white transition cursor-pointer"
            >
              ✕
            </button>
          </form>

          <span
            class="inline-block px-3 py-1 rounded-full bg-peach text-coral text-xs font-bold uppercase tracking-wide mb-3"
          >
            {{ p.tag }}
          </span>
          <h2 id="modal-title" class="font-display font-extrabold text-2xl text-ink pr-8">
            {{ p.title }}
          </h2>
          <p class="mt-3 text-sm text-softink leading-relaxed">{{ p.short }}</p>

          <ul class="mt-4 space-y-2 text-sm text-ink">
            @for (point of p.points; track point) {
              <li class="flex items-start gap-2">
                <span class="text-sage font-bold" aria-hidden="true">✓</span>
                <span>{{ point }}</span>
              </li>
            }
          </ul>

          <div class="mt-6 flex flex-wrap gap-2">
            <a
              [href]="contact.primaryPhoneHref"
              class="px-4 py-2 rounded-full bg-sage text-white text-xs font-bold hover:bg-ink transition"
            >
              Call to Discuss
            </a>
            <a
              [href]="getWhatsappHref(p)"
              target="_blank"
              rel="noopener noreferrer"
              class="px-4 py-2 rounded-full bg-[#25D366] text-ink text-xs font-bold hover:brightness-95 transition"
            >
              WhatsApp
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
    // Light-dismiss fallback for browsers without closedby="any" (e.g., Safari)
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
