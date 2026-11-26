import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LucideAngularModule } from 'lucide-angular';
import { SectionSpyDirective } from '../../core/section-spy';
import { ScrollRevealDirective } from '../../core/scroll-reveal';
import { EDUCATION, EXPERIENCES } from '../../data/projects';

@Component({
  selector: 'app-experience-section',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block' },
  imports: [RouterLink, LucideAngularModule, SectionSpyDirective, ScrollRevealDirective],
  templateUrl: './experience-section.html',
})
export class ExperienceSection {
  protected readonly experiences = EXPERIENCES;
  protected readonly education = EDUCATION;
}
