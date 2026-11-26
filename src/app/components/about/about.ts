import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { SectionSpyDirective } from '../../core/section-spy';
import { ScrollRevealDirective } from '../../core/scroll-reveal';
import { I18nService } from '../../core/i18n.service';
import { Media } from '../../shared/media';
import { PORTRAIT } from '../../data/projects';

@Component({
  selector: 'app-about',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block' },
  imports: [SectionSpyDirective, ScrollRevealDirective, Media],
  templateUrl: './about.html',
})
export class About {
  protected readonly i18n = inject(I18nService);
  protected readonly portrait = PORTRAIT;
}
