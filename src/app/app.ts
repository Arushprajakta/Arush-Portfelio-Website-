import { Component, computed, signal } from '@angular/core';
import { ContactComponent } from './components/contact/contact.component';
import { HeaderComponent } from './components/header/header.component';
import { ProjectModalComponent } from './components/project-modal/project-modal.component';
import {
  CONTACT_INFO,
  EDUCATION,
  EXPERIENCES,
  HIGHLIGHTS,
  PROJECTS,
  PROJECT_FILTERS,
  SKILL_GROUPS,
} from './data/portfolio.data';
import { ProjectCategory, ProjectItem } from './models/portfolio.model';

@Component({
  selector: 'app-root',
  imports: [HeaderComponent, ProjectModalComponent, ContactComponent],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly contact = CONTACT_INFO;
  protected readonly experiences = EXPERIENCES;
  protected readonly filters = PROJECT_FILTERS;
  protected readonly skillGroups = SKILL_GROUPS;
  protected readonly education = EDUCATION;
  protected readonly highlights = HIGHLIGHTS;
  protected readonly currentYear = new Date().getFullYear();

  protected readonly heroWhatsappHref = `https://wa.me/${this.contact.whatsappNumber}?text=${encodeURIComponent(
    'Hello Arush, I visited your portfolio website and would like to connect.'
  )}`;

  protected readonly activeFilter = signal<ProjectCategory>('all');
  protected readonly selectedProject = signal<ProjectItem | null>(null);
  protected readonly toastMessage = signal<string | null>(null);

  protected readonly filteredProjects = computed(() => {
    const filter = this.activeFilter();
    return filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.category === filter);
  });

  private toastTimer: ReturnType<typeof setTimeout> | null = null;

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
