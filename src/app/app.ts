import {
  Component,
  HostListener,
  OnDestroy,
  OnInit,
  computed,
  signal,
} from '@angular/core';
import { CommandPaletteComponent } from './components/command-palette/command-palette.component';
import { ContactComponent } from './components/contact/contact.component';
import { HeaderComponent } from './components/header/header.component';
import { ProjectModalComponent } from './components/project-modal/project-modal.component';
import { QuickBarComponent } from './components/quick-bar/quick-bar.component';
import {
  CAPABILITY_HIGHLIGHTS,
  CONTACT_INFO,
  EDUCATION,
  EXPERIENCES,
  HIGHLIGHTS,
  METRICS,
  PROJECTS,
  PROJECT_FILTERS,
  SKILL_GROUPS,
  SOCIAL_LINKS,
} from './data/portfolio.data';
import { RevealDirective } from './directives/reveal.directive';
import { ProjectCategory, ProjectItem } from './models/portfolio.model';

@Component({
  selector: 'app-root',
  imports: [
    HeaderComponent,
    ProjectModalComponent,
    CommandPaletteComponent,
    ContactComponent,
    QuickBarComponent,
    RevealDirective,
  ],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App implements OnInit, OnDestroy {
  protected readonly contact = CONTACT_INFO;
  protected readonly socialLinks = SOCIAL_LINKS;
  protected readonly metrics = METRICS;
  protected readonly capabilities = CAPABILITY_HIGHLIGHTS;
  protected readonly experiences = EXPERIENCES;
  protected readonly filters = PROJECT_FILTERS;
  protected readonly skillGroups = SKILL_GROUPS;
  protected readonly education = EDUCATION;
  protected readonly highlights = HIGHLIGHTS;
  protected readonly currentYear = new Date().getFullYear();

  protected readonly heroWhatsappHref = `https://wa.me/${this.contact.whatsappNumber}?text=${encodeURIComponent(
    'Hello Arush, I visited your portfolio website and would like to connect.'
  )}`;

  protected readonly activeCapabilityId = signal<Exclude<ProjectCategory, 'all'>>('industrial');
  protected readonly activeFilter = signal<ProjectCategory>('all');
  protected readonly projectSearch = signal('');
  protected readonly selectedProject = signal<ProjectItem | null>(null);
  protected readonly paletteOpen = signal(false);
  protected readonly toastMessage = signal<string | null>(null);
  protected readonly phoneCopied = signal(false);
  protected readonly localTime = signal(this.formatIstTime());
  protected readonly inquiryPrefill = signal<{ subject: string; message: string; nonce: number } | null>(
    null
  );

  // Track open state per experience card so Expand/Collapse All stays synced with manual toggles
  protected readonly openExperiences = signal<boolean[]>(EXPERIENCES.map((_, idx) => idx === 0));

  protected readonly allExperiencesExpanded = computed(() =>
    this.openExperiences().every(Boolean)
  );

  protected readonly activeCapability = computed(
    () =>
      this.capabilities.find((c) => c.id === this.activeCapabilityId()) ?? this.capabilities[0]
  );

  protected readonly categoryCounts = computed<Record<ProjectCategory, number>>(() => ({
    all: PROJECTS.length,
    industrial: PROJECTS.filter((p) => p.category === 'industrial').length,
    embedded: PROJECTS.filter((p) => p.category === 'embedded').length,
    academic: PROJECTS.filter((p) => p.category === 'academic').length,
  }));

  protected readonly filteredProjects = computed(() => {
    const filter = this.activeFilter();
    const q = this.projectSearch().trim().toLowerCase();
    return PROJECTS.filter((p) => {
      const matchCat = filter === 'all' || p.category === filter;
      if (!matchCat) return false;
      if (!q) return true;
      const haystack = `${p.title} ${p.tag} ${p.domain} ${p.short} ${p.role} ${p.techStack.join(' ')} ${p.points.join(' ')}`.toLowerCase();
      return haystack.includes(q);
    });
  });

  protected readonly selectedProjectIndex = computed(() => {
    const current = this.selectedProject();
    if (!current) return 0;
    const idx = this.filteredProjects().findIndex((p) => p.title === current.title);
    return idx >= 0 ? idx : 0;
  });

  private toastTimer: ReturnType<typeof setTimeout> | null = null;
  private phoneTimer: ReturnType<typeof setTimeout> | null = null;
  private clockTimer: ReturnType<typeof setInterval> | null = null;

  ngOnInit(): void {
    if (typeof window !== 'undefined') {
      this.clockTimer = setInterval(() => {
        this.localTime.set(this.formatIstTime());
      }, 30000);
    }
  }

  ngOnDestroy(): void {
    if (this.toastTimer) clearTimeout(this.toastTimer);
    if (this.phoneTimer) clearTimeout(this.phoneTimer);
    if (this.clockTimer) clearInterval(this.clockTimer);
  }

  @HostListener('window:keydown', ['$event'])
  onGlobalKeydown(event: KeyboardEvent): void {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      this.paletteOpen.set(!this.paletteOpen());
    }
  }

  protected openPalette(): void {
    this.paletteOpen.set(true);
  }

  protected closePalette(): void {
    this.paletteOpen.set(false);
  }

  protected scrollToSection(id: string): void {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  }

  protected setCapability(id: Exclude<ProjectCategory, 'all'>): void {
    this.activeCapabilityId.set(id);
  }

  protected exploreCategoryProjects(category: Exclude<ProjectCategory, 'all'>): void {
    this.projectSearch.set('');
    this.activeFilter.set(category);
    this.scrollToSection('projects');
  }

  protected setFilter(category: ProjectCategory): void {
    this.activeFilter.set(category);
  }

  protected onProjectSearch(event: Event): void {
    this.projectSearch.set((event.target as HTMLInputElement).value);
  }

  protected resetProjectFilters(): void {
    this.activeFilter.set('all');
    this.projectSearch.set('');
  }

  protected exploreBySkill(skill: string): void {
    const keyword = skill
      .replace(/Development|Systems|Design|Programming/gi, '')
      .trim()
      .split(/\s+/)[0]
      .toLowerCase();

    const matches = PROJECTS.filter((p) => {
      const text = `${p.title} ${p.short} ${p.domain} ${p.techStack.join(' ')} ${p.points.join(' ')}`.toLowerCase();
      return text.includes(keyword);
    });

    if (matches.length > 0) {
      this.activeFilter.set('all');
      this.projectSearch.set(keyword);
      this.scrollToSection('projects');
      this.showToast(`Showing ${matches.length} project${matches.length > 1 ? 's' : ''} using ${skill}`);
    } else {
      this.showToast(`Core skill: ${skill}`);
    }
  }

  protected toggleAllExperiences(): void {
    const next = !this.allExperiencesExpanded();
    this.openExperiences.set(EXPERIENCES.map(() => next));
  }

  protected onExperienceToggle(index: number, event: Event): void {
    const isOpen = (event.target as HTMLDetailsElement).open;
    this.openExperiences.update((arr) => {
      if (arr[index] === isOpen) return arr;
      const copy = [...arr];
      copy[index] = isOpen;
      return copy;
    });
  }

  protected openProject(project: ProjectItem): void {
    this.selectedProject.set(project);
  }

  protected closeProject(): void {
    this.selectedProject.set(null);
  }

  protected stepProject(delta: -1 | 1): void {
    const list = this.filteredProjects();
    if (list.length <= 1) return;
    const nextIdx = (this.selectedProjectIndex() + delta + list.length) % list.length;
    this.selectedProject.set(list[nextIdx]);
  }

  protected inquireAboutProject(project: ProjectItem): void {
    this.inquiryPrefill.set({
      subject: `Inquiry: ${project.title}`,
      message: `Hello Arush, I would like to discuss your work on "${project.title}" (${project.domain}).`,
      nonce: Date.now(),
    });
    this.scrollToSection('contact');
    this.showToast('Inquiry form pre-filled — just add your name & email!');
  }

  protected copyEmail(): void {
    this.copyText(this.contact.email, `Copied: ${this.contact.email}`);
  }

  protected copyPhone(): void {
    this.copyText(this.contact.primaryPhoneDisplay, `Copied: ${this.contact.primaryPhoneDisplay}`);
    this.phoneCopied.set(true);
    if (this.phoneTimer) clearTimeout(this.phoneTimer);
    this.phoneTimer = setTimeout(() => this.phoneCopied.set(false), 1800);
  }

  protected showToast(message: string): void {
    this.toastMessage.set(message);
    if (this.toastTimer) clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(() => this.toastMessage.set(null), 2600);
  }

  private copyText(text: string, toastMsg: string): void {
    const fallbackCopy = () => {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand('copy');
        this.showToast(toastMsg);
      } catch {
        this.showToast(text);
      }
      document.body.removeChild(ta);
    };

    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(() => this.showToast(toastMsg), fallbackCopy);
    } else {
      fallbackCopy();
    }
  }

  private formatIstTime(): string {
    try {
      return (
        new Intl.DateTimeFormat('en-IN', {
          hour: '2-digit',
          minute: '2-digit',
          hour12: true,
          timeZone: 'Asia/Kolkata',
        }).format(new Date()) + ' IST'
      );
    } catch {
      return 'IST';
    }
  }
}
