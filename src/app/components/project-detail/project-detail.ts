import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  inject,
  input,
  signal,
} from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { Meta } from '@angular/platform-browser';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { map } from 'rxjs';
import { LucideAngularModule } from 'lucide-angular';
import { I18nService } from '../../core/i18n.service';
import { TagList } from '../../shared/tag-list';
import { Media } from '../../shared/media';
import { resolveProjectRelease, type ProjectLearningItem } from '../../data/projects';
import { environment } from '../../../environments/environment';

@Component({
  selector: 'app-project-detail',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, TagList, Media, LucideAngularModule],
  host: {
    '(window:keydown)': 'onKeydown($event)',
  },
  templateUrl: './project-detail.html',
})
export class ProjectDetail {
  readonly slug = input.required<string>();

  protected readonly i18n = inject(I18nService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);

  private readonly queryVersion = toSignal(
    this.route.queryParamMap.pipe(map((params) => params.get('v'))),
    { initialValue: null },
  );

  protected readonly project = computed(() => this.i18n.findLocalizedProject(this.slug()));

  protected readonly view = computed(() => {
    const p = this.project();
    return p ? resolveProjectRelease(p, this.queryVersion()) : null;
  });

  protected readonly prevProject = computed(() => {
    const list = this.i18n.projects();
    const idx = list.findIndex((p) => p.slug === this.slug());
    return idx > 0 ? list[idx - 1] : null;
  });

  protected readonly nextProject = computed(() => {
    const list = this.i18n.projects();
    const idx = list.findIndex((p) => p.slug === this.slug());
    return idx >= 0 && idx < list.length - 1 ? list[idx + 1] : null;
  });

  protected readonly diffOpen = signal(false);
  protected readonly lightboxIndex = signal<number | null>(null);

  protected readonly lightboxShot = computed(() => {
    const idx = this.lightboxIndex();
    const v = this.view();
    if (idx === null || !v) return null;
    return v.shots[idx] ?? null;
  });

  protected readonly keptStackCount = computed(() => {
    const v = this.view();
    if (!v || !v.latestDiff) return 0;
    const added = new Set(v.latestDiff.stackAdded.map((s) => s.toLowerCase()));
    return v.project.stack.filter((s) => !added.has(s.toLowerCase())).length;
  });

  constructor() {
    const meta = inject(Meta);
    const BASE = environment.baseUrl;

    // Reset transient UI state when switching project
    effect(() => {
      this.slug();
      this.diffOpen.set(false);
      this.lightboxIndex.set(null);
    });

    effect(() => {
      const p = this.project();
      if (p) {
        meta.updateTag({ name: 'description', content: p.oneLiner });
        meta.updateTag({ property: 'og:description', content: p.oneLiner });
        meta.updateTag({ property: 'og:title', content: `${p.title} — Nlend Max` });
        meta.updateTag({ property: 'og:url', content: `${BASE}/projets/${p.slug}` });
        meta.updateTag({ name: 'twitter:title', content: `${p.title} — Nlend Max` });
        meta.updateTag({ name: 'twitter:description', content: p.oneLiner });
        if (p.shots[0]) {
          meta.updateTag({ property: 'og:image', content: `${BASE}${p.shots[0].src}` });
          meta.updateTag({ name: 'twitter:image', content: `${BASE}${p.shots[0].src}` });
        }
      }
    });
  }

  protected goBack(): void {
    this.router.navigate(['/'], { state: { scrollTo: 'projets' } });
  }

  protected selectVersion(version: string): void {
    const v = this.view();
    if (!v) return;
    const isLatest = version === v.latestVersion;
    this.lightboxIndex.set(null);
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { v: isLatest ? null : version },
      queryParamsHandling: 'merge',
      replaceUrl: true,
    });
  }

  protected jumpToLatest(): void {
    const v = this.view();
    if (!v?.latestVersion) return;
    this.selectVersion(v.latestVersion);
  }

  protected toggleDiff(): void {
    this.diffOpen.update((open) => !open);
  }

  protected openDiffAndScroll(): void {
    this.diffOpen.set(true);
    document.getElementById('release-history')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }

  protected openLightbox(index: number): void {
    this.lightboxIndex.set(index);
  }

  protected closeLightbox(): void {
    this.lightboxIndex.set(null);
  }

  protected prevShot(): void {
    const v = this.view();
    const idx = this.lightboxIndex();
    if (!v || idx === null || v.shots.length <= 1) return;
    this.lightboxIndex.set((idx - 1 + v.shots.length) % v.shots.length);
  }

  protected nextShot(): void {
    const v = this.view();
    const idx = this.lightboxIndex();
    if (!v || idx === null || v.shots.length <= 1) return;
    this.lightboxIndex.set((idx + 1) % v.shots.length);
  }

  protected onKeydown(event: KeyboardEvent): void {
    if (this.lightboxIndex() === null) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      this.closeLightbox();
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      this.prevShot();
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      this.nextShot();
    }
  }

  protected learningText(item: string | ProjectLearningItem): string {
    return typeof item === 'string' ? item : item.text;
  }

  protected learningResolvedIn(item: string | ProjectLearningItem): string | undefined {
    return typeof item === 'string' ? undefined : item.resolvedIn;
  }
}
