import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  HostListener,
  computed,
  inject,
  signal,
} from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { LucideAngularModule } from 'lucide-angular';
import { SectionTracker } from '../../core/section-tracker';
import { ThemeService } from '../../core/theme.service';
import { I18nService } from '../../core/i18n.service';
import { CONTACT } from '../../data/projects';

@Component({
  selector: 'app-site-header',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, LucideAngularModule],
  template: `
    <!-- ── Barre principale ─────────────────────────────────────────────── -->
    <header
      [class]="
        scrolled()
          ? 'border-b border-bone/10 bg-ink/80 backdrop-blur-[10px] shadow-[0_1px_0_rgba(242,241,237,0.05)]'
          : 'border-b border-transparent bg-transparent'
      "
      class="fixed top-0 right-0 left-0 z-40 flex h-14 items-center justify-between px-6 transition-all duration-300 wide:px-16"
    >
      <!-- Logo / Nom -->
      <a
        routerLink="/"
        (click)="scrollToTop()"
        class="flex items-center gap-2.5 no-underline"
      >
        <img
          src="/images/mx-logo-flat.webp"
          alt="MX logo"
          width="28"
          height="28"
          class="h-7 w-7 rounded-[2px] object-contain"
        />
        <span class="flex items-baseline gap-[5px]">
          <span class="font-display text-[17px] font-extrabold leading-none tracking-[-0.01em] text-bone">
            NLEND
          </span>
          <span class="font-display text-[17px] font-extrabold leading-none tracking-[-0.01em] text-accent">
            MAX
          </span>
        </span>
      </a>

      <!-- Liens desktop -->
      <nav
        [attr.aria-label]="i18n.t().nav.mainNavAria"
        class="hidden items-center gap-5 wide:flex"
      >
        @for (link of navLinks(); track link.id) {
          <button
            type="button"
            (click)="navigateTo(link)"
            class="cursor-pointer border-none bg-transparent p-0 font-sans text-[12px] font-semibold leading-none tracking-[0.06em] uppercase transition-colors duration-200 hover:text-bone"
            [class]="activeId() === link.id ? 'text-bone' : 'text-bone/60'"
          >
            {{ link.label }}
          </button>
        }

        <!-- Sélecteur de langue FR / EN -->
        <button
          type="button"
          (click)="i18n.toggle()"
          [attr.aria-label]="i18n.t().nav.switchLangAria"
          class="flex h-7.5 cursor-pointer items-center gap-1 rounded-[2px] border border-bone/20 bg-transparent px-2 font-mono text-[10.5px] font-bold leading-none tracking-[0.06em] transition-colors duration-200 hover:border-bone/50"
        >
          <span [class]="i18n.lang() === 'fr' ? 'text-accent' : 'text-bone/40'">FR</span>
          <span aria-hidden="true" class="text-bone/25">/</span>
          <span [class]="i18n.lang() === 'en' ? 'text-accent' : 'text-bone/40'">EN</span>
        </button>

        <!-- Theme toggle -->
        <button
          type="button"
          (click)="themeService.toggle()"
          [attr.aria-label]="themeService.theme() === 'dark' ? i18n.t().nav.toLightMode : i18n.t().nav.toDarkMode"
          class="flex size-7.5 cursor-pointer items-center justify-center rounded-[2px] border border-bone/20 bg-transparent transition-colors duration-200 hover:border-bone/50"
        >
          @if (themeService.theme() === 'dark') {
            <lucide-icon name="Sun" [size]="14" class="text-bone/60" aria-hidden="true"></lucide-icon>
          } @else {
            <lucide-icon name="Moon" [size]="14" class="text-bone/60" aria-hidden="true"></lucide-icon>
          }
        </button>

        <!-- CV — lien direct -->
        <a
          [href]="contact.cvUrl"
          [attr.download]="contact.cvFilename"
          class="rounded-[2px] border border-accent/40 px-3.5 py-2 font-sans text-[11px] font-bold leading-none tracking-[0.08em] text-accent uppercase no-underline transition-colors duration-200 hover:border-accent hover:bg-accent/10"
        >
          {{ i18n.t().nav.cvShort }}
        </a>
      </nav>

      <!-- Contrôles mobile : FR/EN rapide + burger -->
      <div class="flex items-center gap-2 wide:hidden">
        <button
          type="button"
          (click)="i18n.toggle()"
          [attr.aria-label]="i18n.t().nav.switchLangAria"
          class="flex h-8 cursor-pointer items-center gap-1 rounded-[2px] border border-bone/20 bg-transparent px-2 font-mono text-[10.5px] font-bold leading-none tracking-[0.06em]"
        >
          <span [class]="i18n.lang() === 'fr' ? 'text-accent' : 'text-bone/40'">FR</span>
          <span aria-hidden="true" class="text-bone/25">/</span>
          <span [class]="i18n.lang() === 'en' ? 'text-accent' : 'text-bone/40'">EN</span>
        </button>

        <button
          type="button"
          (click)="toggleMenu()"
          [attr.aria-expanded]="menuOpen()"
          aria-controls="mobile-menu"
          [attr.aria-label]="menuOpen() ? i18n.t().nav.closeMenuAria : i18n.t().nav.openMenuAria"
          class="relative flex size-10 cursor-pointer items-center justify-center rounded-[2px] border-none bg-transparent"
        >
          <span
            aria-hidden="true"
            class="absolute h-[1.5px] w-5 bg-bone transition-all duration-300"
            [class]="menuOpen() ? 'rotate-45 translate-y-0' : '-translate-y-[6px]'"
          ></span>
          <span
            aria-hidden="true"
            class="absolute h-[1.5px] w-5 bg-bone transition-all duration-300"
            [class]="menuOpen() ? 'opacity-0 scale-x-0' : 'opacity-100'"
          ></span>
          <span
            aria-hidden="true"
            class="absolute h-[1.5px] w-5 bg-bone transition-all duration-300"
            [class]="menuOpen() ? '-rotate-45 translate-y-0' : 'translate-y-[6px]'"
          ></span>
        </button>
      </div>
    </header>

    <!-- ── Menu mobile plein écran ─────────────────────────────────────── -->
    <div
      id="mobile-menu"
      [attr.inert]="menuOpen() ? null : ''"
      [class]="
        menuOpen()
          ? 'opacity-100 pointer-events-auto translate-y-0'
          : 'opacity-0 pointer-events-none -translate-y-2'
      "
      class="fixed inset-0 z-30 flex flex-col justify-between bg-ink/96 px-6 pt-24 pb-10 backdrop-blur-[16px] transition-all duration-300 wide:hidden"
    >
      <nav [attr.aria-label]="i18n.t().nav.mainNavAria" class="flex flex-col gap-6">
        @for (link of navLinks(); track link.id; let i = $index) {
          <button
            type="button"
            (click)="navigateTo(link); closeMenu()"
            class="flex cursor-pointer items-baseline gap-4 border-none bg-transparent p-0 text-left transition-colors duration-200"
          >
            <span class="font-mono text-[11px] font-bold tracking-[0.08em] text-accent">
              {{ link.index }}
            </span>
            <span
              class="font-display text-[32px] font-extrabold leading-none tracking-[-0.02em] transition-colors duration-200 hover:text-accent"
              [class]="activeId() === link.id ? 'text-accent' : 'text-bone'"
            >
              {{ link.label }}
            </span>
          </button>
        }
      </nav>

      <!-- Bas du menu mobile -->
      <div class="flex flex-wrap items-center gap-4 border-t border-bone/10 pt-6">
        <button
          type="button"
          (click)="themeService.toggle()"
          [attr.aria-label]="themeService.theme() === 'dark' ? i18n.t().nav.toLightMode : i18n.t().nav.toDarkMode"
          class="flex cursor-pointer items-center gap-2 border-none bg-transparent p-0 font-sans text-[12px] font-semibold leading-none tracking-[0.06em] text-bone/60 uppercase transition-colors hover:text-bone"
        >
          @if (themeService.theme() === 'dark') {
            <lucide-icon name="Sun" [size]="14" aria-hidden="true"></lucide-icon>
            {{ i18n.t().nav.lightModeLabel }}
          } @else {
            <lucide-icon name="Moon" [size]="14" aria-hidden="true"></lucide-icon>
            {{ i18n.t().nav.darkModeLabel }}
          }
        </button>
        <a
          [href]="contact.cvUrl"
          [attr.download]="contact.cvFilename"
          (click)="closeMenu()"
          class="rounded-[2px] border border-accent/40 px-4 py-2.5 font-sans text-[12px] font-bold leading-none tracking-[0.08em] text-accent uppercase no-underline"
        >
          {{ i18n.t().nav.cvDownload }}
        </a>
        <a
          [href]="contact.linkedin"
          target="_blank"
          rel="noopener"
          (click)="closeMenu()"
          class="font-sans text-[12px] font-semibold leading-none tracking-[0.06em] text-bone/60 uppercase no-underline hover:text-bone"
        >
          LinkedIn
        </a>
        <a
          [href]="contact.github"
          target="_blank"
          rel="noopener"
          (click)="closeMenu()"
          class="font-sans text-[12px] font-semibold leading-none tracking-[0.06em] text-bone/60 uppercase no-underline hover:text-bone"
        >
          GitHub
        </a>
      </div>
    </div>
  `,
})
export class SiteHeader {
  private readonly tracker = inject(SectionTracker, { optional: true });
  private readonly router = inject(Router);
  protected readonly themeService = inject(ThemeService);
  protected readonly i18n = inject(I18nService);
  protected readonly contact = CONTACT;

  protected readonly scrolled = signal(false);
  protected readonly menuOpen = signal(false);
  protected readonly activeId = this.tracker?.activeId ?? signal('');

  protected readonly navLinks = computed(() => {
    const n = this.i18n.t().nav;
    return [
      { id: 'a-propos',   label: n.about,      index: '01', route: null },
      { id: 'experience', label: n.experience, index: '02', route: null },
      { id: 'projets',    label: n.projects,   index: '03', route: null },
      { id: 'stack',      label: n.stack,      index: '04', route: null },
      { id: 'contact',    label: n.contact,    index: '05', route: null },
    ];
  });

  constructor() {
    const onScroll = () => this.scrolled.set(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    inject(DestroyRef).onDestroy(() => window.removeEventListener('scroll', onScroll));
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (this.menuOpen()) this.closeMenu();
  }

  protected scrollToTop(): void {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  protected toggleMenu(): void {
    this.menuOpen.update((v) => !v);
    document.body.style.overflow = this.menuOpen() ? 'hidden' : '';
  }

  protected closeMenu(): void {
    this.menuOpen.set(false);
    document.body.style.overflow = '';
  }

  protected navigateTo(link: { id: string; route: string | null }): void {
    if (link.route) {
      this.router.navigateByUrl(link.route);
      return;
    }

    if (this.tracker) {
      this.tracker.scrollTo(link.id);
    } else {
      this.router.navigate(['/'], { fragment: link.id });
    }
  }
}
