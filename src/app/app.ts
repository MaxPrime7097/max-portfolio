import {
  ChangeDetectionStrategy,
  Component,
  computed,
  DestroyRef,
  inject,
  signal,
} from '@angular/core';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { SectionTracker } from './core/section-tracker';
import { SectionSpyDirective } from './core/section-spy';
import { I18nService } from './core/i18n.service';
import { VISIBLE_PROJECTS } from './data/projects';
import { BackToTop } from './shared/back-to-top';
import { CursorFollower } from './shared/cursor-follower';
import { SiteHeader } from './components/header/site-header';
import { SiteFooter } from './components/footer/site-footer';
import { Hero } from './components/hero/hero';
import { About } from './components/about/about';
import { ExperienceSection } from './components/experience/experience-section';
import { ProjectsGrid } from './components/projects/projects-grid';
import { ContributionsSection } from './components/contributions/contributions-section';
import { StackSection } from './components/skills/stack-section';
import { ContactSection } from './components/contact/contact-section';

@Component({
  selector: 'app-root',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [SectionTracker],
  host: { class: 'relative block min-h-screen overflow-x-hidden' },
  imports: [
    RouterOutlet,
    SectionSpyDirective,
    BackToTop,
    CursorFollower,
    SiteHeader,
    SiteFooter,
    Hero,
    About,
    ExperienceSection,
    ProjectsGrid,
    ContributionsSection,
    StackSection,
    ContactSection,
  ],
  templateUrl: './app.html',
})
export class App {
  protected readonly tracker = inject(SectionTracker);
  protected readonly i18n = inject(I18nService);

  private readonly url = signal('/');
  protected readonly isHome = computed(() => {
    const path = this.url().split(/[?#]/)[0];
    return path === '/' || path === '';
  });

  protected readonly projectsCountWord = computed(() => {
    const words = this.i18n.t().projects.countWords;
    const n = VISIBLE_PROJECTS.length;
    return words[n] ?? String(n);
  });

  constructor() {
    const router = inject(Router);
    const destroyRef = inject(DestroyRef);

    // Seed with the current URL (handles direct navigation / refresh)
    this.url.set(router.url);
    let prevPath = router.url.split(/[?#]/)[0];

    const sub = router.events.subscribe((e) => {
      if (e instanceof NavigationEnd) {
        const nextUrl = e.urlAfterRedirects;
        const nextPath = nextUrl.split(/[?#]/)[0];
        this.url.set(nextUrl);

        // Navigation vers une autre page détail → scroll to top
        // (changer uniquement ?v=... sur le même projet ne saute pas en haut)
        if (nextPath.startsWith('/projets/') && nextPath !== prevPath) {
          prevPath = nextPath;
          window.scrollTo({ top: 0, behavior: 'instant' });
          return;
        }
        prevPath = nextPath;

        // Retour vers la home avec state.scrollTo (depuis goBack())
        const scrollTarget = (history.state as { scrollTo?: string })?.scrollTo;
        if (scrollTarget && nextPath === '/') {
          setTimeout(() => {
            document.getElementById(scrollTarget)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }, 80);
        }
      }
    });

    destroyRef.onDestroy(() => sub.unsubscribe());
  }
}
