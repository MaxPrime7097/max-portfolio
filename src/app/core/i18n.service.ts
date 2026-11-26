import { Injectable, PLATFORM_ID, computed, effect, inject, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { UI_COPY, type Lang } from '../data/i18n.ui';
import {
  CONTRIBUTIONS,
  EDUCATION,
  EXPERIENCES,
  STACK_GROUPS,
  VISIBLE_PROJECTS,
  findProject,
  type Project,
} from '../data/projects';

export type { Lang } from '../data/i18n.ui';

type EnModule = typeof import('../data/projects.en');

const STORAGE_KEY = 'portfolio-lang';

@Injectable({ providedIn: 'root' })
export class I18nService {
  private readonly platformId = inject(PLATFORM_ID);

  readonly lang = signal<Lang>('fr');
  readonly t = computed(() => UI_COPY[this.lang()]);

  /** Chargé à la demande uniquement lorsque la langue anglaise est activée. */
  private readonly enModule = signal<EnModule | null>(null);

  readonly projects = computed(() => {
    const en = this.enModule();
    return this.lang() === 'en' && en ? en.getLocalizedProjects('en') : VISIBLE_PROJECTS;
  });

  readonly experiences = computed(() => {
    const en = this.enModule();
    return this.lang() === 'en' && en ? en.getLocalizedExperiences('en') : EXPERIENCES;
  });

  readonly education = computed(() => {
    const en = this.enModule();
    return this.lang() === 'en' && en ? en.getLocalizedEducation('en') : EDUCATION;
  });

  readonly contributions = computed(() => {
    const en = this.enModule();
    return this.lang() === 'en' && en ? en.getLocalizedContributions('en') : CONTRIBUTIONS;
  });

  readonly stackGroups = computed(() => {
    const en = this.enModule();
    return this.lang() === 'en' && en ? en.getLocalizedStackGroups('en') : STACK_GROUPS;
  });

  constructor() {
    if (!isPlatformBrowser(this.platformId)) return;

    const saved = localStorage.getItem(STORAGE_KEY) as Lang | null;
    if (saved === 'fr' || saved === 'en') {
      this.lang.set(saved);
    } else if (navigator.language?.toLowerCase().startsWith('en')) {
      this.lang.set('en');
    }

    effect(() => {
      const l = this.lang();
      document.documentElement.lang = l;
      localStorage.setItem(STORAGE_KEY, l);

      if (l === 'en' && !this.enModule()) {
        void import('../data/projects.en').then((mod) => this.enModule.set(mod));
      }
    });
  }

  setLang(lang: Lang): void {
    this.lang.set(lang);
  }

  toggle(): void {
    this.lang.update((l) => (l === 'fr' ? 'en' : 'fr'));
  }

  findLocalizedProject(slug: string): Project | undefined {
    const base = findProject(slug);
    if (!base) return undefined;
    const en = this.enModule();
    return this.lang() === 'en' && en ? en.localizeProject(base, 'en') : base;
  }
}
