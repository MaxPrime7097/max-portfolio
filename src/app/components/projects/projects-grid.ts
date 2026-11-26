import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LucideAngularModule } from 'lucide-angular';
import { ScrollRevealDirective } from '../../core/scroll-reveal';
import { VISIBLE_PROJECTS, getLatestRelease, type Project } from '../../data/projects';

@Component({
  selector: 'app-projects-grid',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block' },
  imports: [RouterLink, LucideAngularModule, ScrollRevealDirective],
  templateUrl: './projects-grid.html',
})
export class ProjectsGrid {
  protected readonly projects = VISIBLE_PROJECTS;

  protected latestRelease(project: Project) {
    return getLatestRelease(project);
  }
}
