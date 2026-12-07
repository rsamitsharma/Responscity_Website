import { Component } from '@angular/core';
import { ScrollMotion } from '../../../shared/scroll-motion';

/**
 * Recognition, technology and careers: four cards in two staggered columns.
 * Each column drifts down slightly as the page scrolls (desktop only).
 */
@Component({
  selector: 'app-home-highlights',
  templateUrl: './highlights.html',
  styleUrl: './highlights.scss',
  imports: [ScrollMotion],
})
export class HighlightsSection {
  protected readonly technologies = ['JavaScript', 'TypeScript', 'Node.JS', 'Angular', 'Ionic', 'Nest Js', 'Python'];
}
