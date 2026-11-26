import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LucideAngularModule } from 'lucide-angular';
import { ScrollRevealDirective } from '../../core/scroll-reveal';
import { I18nService } from '../../core/i18n.service';
import { getLatestRelease, type Project } from '../../data/projects';

@Component({
  selector: 'app-projects-grid',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block' },
  imports: [RouterLink, LucideAngularModule, ScrollRevealDirective],
  templateUrl: './projects-grid.html',
})
export class ProjectsGrid {
  protected readonly i18n = inject(I18nService);

  protected latestRelease(project: Project) {
    return getLatestRelease(project);
  }
}
