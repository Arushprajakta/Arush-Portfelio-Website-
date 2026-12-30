import {
  AfterViewInit,
  Component,
  ElementRef,
  HostListener,
  computed,
  effect,
  input,
  output,
  signal,
  viewChild,
} from '@angular/core';
import { CONTACT_INFO, PROJECTS } from '../../data/portfolio.data';
import { ProjectItem } from '../../models/portfolio.model';

interface PaletteAction {
  id: string;
  group: 'Quick Actions' | 'Sections' | 'Projects';
  title: string;
  subtitle: string;
  keywords: string;
  run: () => void;
}

@Component({
  selector: 'app-command-palette',
  template: `
    <dialog
      #paletteDialog
      class="project-dialog"
      closedby="any"
      aria-label="Quick search and navigation"
      (close)="onNativeClose()"
    >
      <div
        class="bg-surface text-ink rounded-[1.75rem] w-full overflow-hidden shadow-2xl border border-hairline-strong"
      >
        <!-- Search bar -->
        <div class="flex items-center gap-3 px-5 py-4 border-b border-hairline bg-cream/60">
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            class="text-muted shrink-0"
            aria-hidden="true"
          >
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.3-4.3" />
          </svg>
          <input
            #searchInput
            type="search"
            [value]="query()"
            (input)="onQueryInput($event)"
            placeholder="Search projects, skills, sections, or actions..."
            aria-label="Search portfolio"
            autocomplete="off"
            spellcheck="false"
            class="flex-1 min-w-0 bg-transparent text-base sm:text-sm text-ink placeholder:text-muted focus:outline-none"
          />
          <form method="dialog">
            <button
              type="submit"
              class="px-2.5 py-1 rounded-lg bg-surface border border-hairline font-mono text-[11px] font-medium text-softink hover:text-ink transition cursor-pointer"
            >
              Esc
            </button>
          </form>
        </div>

        <!-- Results -->
        <div class="max-h-[min(24rem,55dvh)] overflow-y-auto p-2.5 space-y-1">
          @if (filteredActions().length === 0) {
            <div class="py-10 text-center text-sm text-softink">
              No matches for <strong class="text-ink">"{{ query() }}"</strong>.
            </div>
          } @else {
            @for (action of filteredActions(); track action.id; let i = $index) {
              <button
                type="button"
                (mouseenter)="activeIndex.set(i)"
                (click)="execute(action)"
                class="w-full text-left flex items-center justify-between gap-3 px-4 py-3 rounded-2xl transition cursor-pointer"
                [class]="
                  activeIndex() === i
                    ? 'bg-peach text-ink'
                    : 'hover:bg-cream text-ink'
                "
              >
                <div class="min-w-0">
                  <div class="flex items-center gap-2">
                    <span class="font-semibold text-sm truncate">{{ action.title }}</span>
                    <span
                      class="shrink-0 px-2 py-0.5 rounded-full bg-surface border border-hairline font-mono text-[10px] font-medium text-muted"
                    >
                      {{ action.group }}
                    </span>
                  </div>
                  <p class="text-xs text-softink truncate mt-0.5">{{ action.subtitle }}</p>
                </div>
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  class="shrink-0 text-coral"
                  aria-hidden="true"
                >
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </button>
            }
          }
        </div>

        <!-- Footer hint -->
        <div
          class="hidden sm:flex items-center justify-between px-5 py-2.5 border-t border-hairline bg-cream/60 font-mono text-[10px] text-muted"
        >
          <span>Use ↑ ↓ to navigate · Enter to open · Esc to close</span>
          <span>{{ filteredActions().length }} items</span>
        </div>
      </div>
    </dialog>
  `,
})
export class CommandPaletteComponent implements AfterViewInit {
  readonly open = input<boolean>(false);
  readonly closed = output<void>();
  readonly projectSelected = output<ProjectItem>();
  readonly copyEmailRequested = output<void>();
  readonly sectionRequested = output<string>();

  private readonly dialogRef = viewChild.required<ElementRef<HTMLDialogElement>>('paletteDialog');
  private readonly inputRef = viewChild.required<ElementRef<HTMLInputElement>>('searchInput');

  protected readonly query = signal('');
  protected readonly activeIndex = signal(0);

  private readonly allActions: PaletteAction[] = [
    {
      id: 'act-call',
      group: 'Quick Actions',
      title: `Call ${CONTACT_INFO.primaryPhoneDisplay}`,
      subtitle: 'Place a direct voice call',
      keywords: 'call phone mobile voice dial contact',
      run: () => {
        window.location.href = CONTACT_INFO.primaryPhoneHref;
      },
    },
    {
      id: 'act-wa',
      group: 'Quick Actions',
      title: 'Chat on WhatsApp',
      subtitle: 'Open instant WhatsApp conversation',
      keywords: 'whatsapp chat message contact',
      run: () => {
        window.open(
          `https://wa.me/${CONTACT_INFO.whatsappNumber}?text=${encodeURIComponent(
            'Hello Arush, I visited your portfolio website and would like to connect.'
          )}`,
          '_blank',
          'noopener,noreferrer'
        );
      },
    },
    {
      id: 'act-email',
      group: 'Quick Actions',
      title: 'Copy Direct Email',
      subtitle: CONTACT_INFO.email,
      keywords: 'email mail gmail copy address contact',
      run: () => this.copyEmailRequested.emit(),
    },
    {
      id: 'sec-about',
      group: 'Sections',
      title: '01 / Profile',
      subtitle: 'Overview, education highlights & location',
      keywords: 'about profile summary bio',
      run: () => this.sectionRequested.emit('about'),
    },
    {
      id: 'sec-cap',
      group: 'Sections',
      title: '02 / Engineering Showcase',
      subtitle: 'Industrial SCADA, Embedded PCB & IoT Research',
      keywords: 'focus showcase capabilities plc scada hardware',
      run: () => this.sectionRequested.emit('capabilities'),
    },
    {
      id: 'sec-exp',
      group: 'Sections',
      title: '03 / Work Experience',
      subtitle: 'Career timeline & key deliverables',
      keywords: 'experience work job career timeline abhinav mit',
      run: () => this.sectionRequested.emit('experience'),
    },
    {
      id: 'sec-proj',
      group: 'Sections',
      title: '04 / Featured Projects',
      subtitle: 'Filterable case studies & technical modules',
      keywords: 'projects portfolio modules work',
      run: () => this.sectionRequested.emit('projects'),
    },
    {
      id: 'sec-skills',
      group: 'Sections',
      title: '05 / Technical Stack & Skills',
      subtitle: 'Embedded, Industrial Automation & Languages',
      keywords: 'skills stack languages python c++ java angular plc',
      run: () => this.sectionRequested.emit('skills'),
    },
    {
      id: 'sec-cred',
      group: 'Sections',
      title: '06 / Education & Publications',
      subtitle: 'M.Tech, B.Tech, Diploma, PSPAC 2026 & IRJET',
      keywords: 'education degree mtech btech diploma certifications papers pspac irjet vlsid',
      run: () => this.sectionRequested.emit('credentials'),
    },
    {
      id: 'sec-contact',
      group: 'Sections',
      title: '07 / Send an Inquiry',
      subtitle: 'Direct contact form (Netlify Forms)',
      keywords: 'contact inquiry form message',
      run: () => this.sectionRequested.emit('contact'),
    },
    ...PROJECTS.map((project, idx): PaletteAction => ({
      id: `proj-${idx}`,
      group: 'Projects',
      title: project.title,
      subtitle: `${project.tag} · ${project.year}`,
      keywords: `${project.title} ${project.tag} ${project.domain} ${project.short} ${project.techStack.join(' ')}`,
      run: () => this.projectSelected.emit(project),
    })),
  ];

  protected readonly filteredActions = computed(() => {
    const q = this.query().trim().toLowerCase();
    if (!q) return this.allActions;
    return this.allActions.filter(
      (a) =>
        a.title.toLowerCase().includes(q) ||
        a.subtitle.toLowerCase().includes(q) ||
        a.keywords.toLowerCase().includes(q)
    );
  });

  constructor() {
    effect(() => {
      const shouldOpen = this.open();
      const dialog = this.dialogRef().nativeElement;
      if (shouldOpen && !dialog.open) {
        this.query.set('');
        this.activeIndex.set(0);
        dialog.showModal();
        setTimeout(() => this.inputRef().nativeElement.focus(), 0);
      } else if (!shouldOpen && dialog.open) {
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
        if (pressedOutside && outside(e) && dialog.open) dialog.close();
      });
    }
  }

  @HostListener('keydown', ['$event'])
  onKeydown(event: KeyboardEvent): void {
    if (!this.open()) return;
    const list = this.filteredActions();
    if (list.length === 0) return;

    if (event.key === 'ArrowDown') {
      event.preventDefault();
      this.activeIndex.update((i) => (i + 1) % list.length);
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      this.activeIndex.update((i) => (i - 1 + list.length) % list.length);
    } else if (event.key === 'Enter' && document.activeElement === this.inputRef().nativeElement) {
      event.preventDefault();
      this.execute(list[this.activeIndex()] ?? list[0]);
    }
  }

  protected onQueryInput(event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.query.set(value);
    this.activeIndex.set(0);
  }

  protected execute(action: PaletteAction): void {
    this.dialogRef().nativeElement.close();
    action.run();
  }

  protected onNativeClose(): void {
    this.closed.emit();
  }
}
