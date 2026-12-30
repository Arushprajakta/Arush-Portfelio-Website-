import { Injectable, signal } from '@angular/core';

export type ColorScheme = 'light' | 'dark';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly storageKey = 'color-scheme';
  private readonly meta = document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]');

  readonly activeScheme = signal<ColorScheme>(this.resolveCurrentScheme());

  constructor() {
    if (typeof window !== 'undefined') {
      window.addEventListener('storage', (event) => {
        if (event.key === this.storageKey) {
          this.applyMeta(event.newValue === 'light' || event.newValue === 'dark' ? event.newValue : null);
          this.activeScheme.set(this.resolveCurrentScheme());
        }
      });

      if (typeof window.matchMedia === 'function') {
        const mq = window.matchMedia('(prefers-color-scheme: dark)');
        mq.addEventListener('change', () => {
          this.activeScheme.set(this.resolveCurrentScheme());
        });
      }
    }
  }

  toggle(): void {
    const current = this.resolveCurrentScheme();
    const target: ColorScheme = current === 'dark' ? 'light' : 'dark';
    const system: ColorScheme = this.getSystemScheme();

    try {
      if (target !== system) {
        localStorage.setItem(this.storageKey, target);
        this.applyMeta(target);
      } else {
        // Reverting to OS preference: remove stored override so future OS changes still apply
        localStorage.removeItem(this.storageKey);
        this.applyMeta(null);
      }
    } catch {
      this.applyMeta(target);
    }

    this.activeScheme.set(target);
  }

  private getSystemScheme(): ColorScheme {
    return typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-color-scheme: dark)').matches
      ? 'dark'
      : 'light';
  }

  private getStoredScheme(): ColorScheme | null {
    try {
      const value = localStorage.getItem(this.storageKey);
      return value === 'light' || value === 'dark' ? value : null;
    } catch {
      return null;
    }
  }

  private resolveCurrentScheme(): ColorScheme {
    return this.getStoredScheme() ?? this.getSystemScheme();
  }

  private applyMeta(override: ColorScheme | null): void {
    if (this.meta) {
      this.meta.content = override ?? 'light dark';
    }
  }
}
