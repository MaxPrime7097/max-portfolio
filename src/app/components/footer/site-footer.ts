import { ChangeDetectionStrategy, Component, PLATFORM_ID, computed, inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { Router } from '@angular/router';
import { LucideAngularModule } from 'lucide-angular';
import { I18nService } from '../../core/i18n.service';
import { CONTACT } from '../../data/projects';

@Component({
  selector: 'app-site-footer',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideAngularModule],
  template: `
    <footer class="relative overflow-hidden border-t border-bone/10 px-6 pt-16 pb-10 wide:px-16">
      <div aria-hidden="true" class="footer-gradient pointer-events-none absolute inset-0 z-0"></div>
      <div aria-hidden="true" class="hero-grain pointer-events-none absolute inset-0 z-0 opacity-[0.14]"></div>
      <div class="relative z-10">

        <!-- ── Contenu principal ─────────────────────────────────────────── -->
        <div class="mb-14 grid grid-cols-1 gap-10 wide:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] wide:gap-16">

          <!-- Colonne gauche : identité + citation + CTA CV -->
          <div class="flex flex-col gap-5">
            <div class="flex items-center gap-3">
              <img
                src="/images/mx-logo-flat.webp"
                alt="MX logo"
                width="36"
                height="36"
                class="h-9 w-9 rounded-[2px] object-contain"
              />
              <div>
                <p class="m-0 font-display text-[22px] font-extrabold leading-none tracking-[-0.02em]">
                  <span class="text-bone">NLEND </span>
                  <span class="text-accent">MAX</span>
                </p>
                <p class="m-0 mt-1.5 max-w-[38ch] font-sans text-[13px] leading-[1.6] text-bone/50">
                  {{ i18n.t().footer.tagline }}
                </p>
              </div>
            </div>

            <blockquote class="m-0">
              <p class="m-0 font-serif text-[14px] leading-[1.5] text-accent italic">
                {{ i18n.t().footer.quote }}
              </p>
              <cite class="mt-0.5 block font-mono text-[10px] font-semibold not-italic tracking-[0.06em] text-bone/50">
                — Alan Kay
              </cite>
            </blockquote>

            <a
              [href]="contact.cvUrl"
              [attr.download]="contact.cvFilename"
              class="inline-flex self-start items-center gap-2 rounded-[2px] border border-accent/40 px-4 py-2.5 font-sans text-[12px] font-bold leading-none tracking-[0.07em] text-accent uppercase no-underline transition-colors duration-200 hover:border-accent hover:bg-accent/10"
            >
              {{ i18n.t().nav.cvDownload }}
            </a>
          </div>

          <!-- Colonne droite : nav + liens sociaux -->
          <div class="flex flex-col gap-8 wide:items-end">
            <nav [attr.aria-label]="i18n.t().footer.quickNavAria">
              <ul class="m-0 flex list-none flex-col gap-2.5 p-0 wide:items-end">
                @for (link of navLinks(); track link.id) {
                  <li>
                    <button
                      type="button"
                      (click)="scrollTo(link.id)"
                      class="cursor-pointer border-none bg-transparent p-0 font-sans text-[13px] font-semibold leading-none tracking-[0.04em] text-bone/55 uppercase no-underline transition-colors duration-200 hover:text-bone"
                    >
                      {{ link.label }}
                    </button>
                  </li>
                }
              </ul>
            </nav>

            <!-- Liens sociaux -->
            <div class="flex flex-wrap gap-5">
              <a
                [href]="contact.github"
                target="_blank"
                rel="noopener"
                class="flex items-center gap-1.5 font-sans text-[12px] font-semibold leading-none tracking-[0.04em] text-bone/55 uppercase no-underline transition-colors duration-200 hover:text-bone"
              >
                <lucide-icon name="Github" [size]="14" aria-hidden="true"></lucide-icon>
                GitHub
              </a>
              <a
                [href]="contact.linkedin"
                target="_blank"
                rel="noopener"
                class="flex items-center gap-1.5 font-sans text-[12px] font-semibold leading-none tracking-[0.04em] text-bone/55 uppercase no-underline transition-colors duration-200 hover:text-bone"
              >
                <lucide-icon name="Linkedin" [size]="14" aria-hidden="true"></lucide-icon>
                LinkedIn
              </a>
              <a
                [href]="contact.instagram"
                target="_blank"
                rel="noopener"
                class="flex items-center gap-1.5 font-sans text-[12px] font-semibold leading-none tracking-[0.04em] text-bone/55 uppercase no-underline transition-colors duration-200 hover:text-bone"
              >
                <lucide-icon name="Instagram" [size]="14" aria-hidden="true"></lucide-icon>
                Instagram
              </a>
            </div>
          </div>
        </div>

        <!-- ── Séparateur ────────────────────────────────────────────────── -->
        <div class="flex flex-wrap items-center justify-between gap-3 border-t border-bone/10 pt-6">
          <span class="font-mono text-[11px] font-medium leading-none text-bone/40">
            © {{ year }} Nlend Max — {{ i18n.t().footer.rights }}
          </span>
          <span class="font-mono text-[11px] font-medium leading-none text-bone/40">
            {{ i18n.t().footer.builtWith }}
          </span>
        </div>

      </div>
    </footer>
  `,
})
export class SiteFooter {
  protected readonly i18n = inject(I18nService);
  protected readonly contact = CONTACT;
  protected readonly year = new Date().getFullYear();
  private readonly router = inject(Router);
  private readonly platformId = inject(PLATFORM_ID);

  protected readonly navLinks = computed(() => {
    const n = this.i18n.t().nav;
    return [
      { id: 'a-propos',   label: n.about },
      { id: 'experience', label: n.experience },
      { id: 'projets',    label: n.projects },
      { id: 'stack',      label: n.stack },
      { id: 'contact',    label: n.contact },
    ];
  });

  protected scrollTo(id: string): void {
    if (!isPlatformBrowser(this.platformId)) return;
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      this.router.navigate(['/'], { state: { scrollTo: id } });
    }
  }
}
