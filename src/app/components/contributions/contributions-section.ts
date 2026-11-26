import { ChangeDetectionStrategy, Component } from '@angular/core';
import { LucideAngularModule } from 'lucide-angular';
import { ScrollRevealDirective } from '../../core/scroll-reveal';
import { CONTRIBUTIONS } from '../../data/projects';

@Component({
  selector: 'app-contributions-section',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block' },
  imports: [LucideAngularModule, ScrollRevealDirective],
  templateUrl: './contributions-section.html',
})
export class ContributionsSection {
  protected readonly contributions = CONTRIBUTIONS;
}
