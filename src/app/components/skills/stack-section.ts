import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { SectionSpyDirective } from '../../core/section-spy';
import { ScrollRevealDirective } from '../../core/scroll-reveal';
import { I18nService } from '../../core/i18n.service';
import { type StackItem } from '../../data/projects';

@Component({
  selector: 'app-stack-section',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block' },
  imports: [SectionSpyDirective, ScrollRevealDirective],
  templateUrl: './stack-section.html',
})
export class StackSection {
  protected readonly i18n = inject(I18nService);

  protected trackItem(_: number, item: StackItem): string {
    return item.name;
  }
}
