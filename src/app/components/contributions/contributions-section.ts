import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { LucideAngularModule } from 'lucide-angular';
import { ScrollRevealDirective } from '../../core/scroll-reveal';
import { I18nService } from '../../core/i18n.service';

@Component({
  selector: 'app-contributions-section',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block' },
  imports: [LucideAngularModule, ScrollRevealDirective],
  templateUrl: './contributions-section.html',
})
export class ContributionsSection {
  protected readonly i18n = inject(I18nService);
}
