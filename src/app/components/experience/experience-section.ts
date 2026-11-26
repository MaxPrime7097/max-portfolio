import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LucideAngularModule } from 'lucide-angular';
import { SectionSpyDirective } from '../../core/section-spy';
import { ScrollRevealDirective } from '../../core/scroll-reveal';
import { I18nService } from '../../core/i18n.service';

@Component({
  selector: 'app-experience-section',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block' },
  imports: [RouterLink, LucideAngularModule, SectionSpyDirective, ScrollRevealDirective],
  templateUrl: './experience-section.html',
})
export class ExperienceSection {
  protected readonly i18n = inject(I18nService);
}
