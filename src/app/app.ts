import { Component, computed, signal } from '@angular/core';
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
    ContactComponent,
    QuickBarComponent,
    RevealDirective,
  ],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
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
  protected readonly selectedProject = signal<ProjectItem | null>(null);
  protected readonly toastMessage = signal<string | null>(null);

  protected readonly activeCapability = computed(
    () =>
      this.capabilities.find((c) => c.id === this.activeCapabilityId()) ?? this.capabilities[0]
  );

  protected readonly filteredProjects = computed(() => {
    const filter = this.activeFilter();
    return filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.category === filter);
  });

  private toastTimer: ReturnType<typeof setTimeout> | null = null;

  protected setCapability(id: Exclude<ProjectCategory, 'all'>): void {
    this.activeCapabilityId.set(id);
  }

  protected exploreCategoryProjects(category: Exclude<ProjectCategory, 'all'>): void {
    this.activeFilter.set(category);
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  }

  protected setFilter(category: ProjectCategory): void {
    this.activeFilter.set(category);
  }

  protected openProject(project: ProjectItem): void {
    this.selectedProject.set(project);
  }

  protected closeProject(): void {
    this.selectedProject.set(null);
  }

  protected showToast(message: string): void {
    this.toastMessage.set(message);
    if (this.toastTimer) {
      clearTimeout(this.toastTimer);
    }
    this.toastTimer = setTimeout(() => {
      this.toastMessage.set(null);
    }, 2600);
  }
}
