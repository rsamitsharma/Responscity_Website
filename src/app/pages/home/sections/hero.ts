import { Component } from '@angular/core';
import { Reveal } from '../../../shared/reveal';

/** Full-height hero banner with the headline. */
@Component({
  selector: 'app-home-hero',
  templateUrl: './hero.html',
  styleUrl: './hero.scss',
  imports: [Reveal],
})
export class HeroSection {}
