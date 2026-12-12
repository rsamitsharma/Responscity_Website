import { Component } from '@angular/core';
import { CountUp } from '../../../shared/count-up';
import { Reveal } from '../../../shared/reveal';

// Full-height hero: headline, two calls to action and the key figures, which count up on arrival.
@Component({
  selector: 'app-home-hero',
  templateUrl: './hero.html',
  styleUrl: './hero.scss',
  imports: [Reveal, CountUp],
})
export class HeroSection {
  protected readonly stats = [
    { value: '50+', label: 'Cities empowered' },
    { value: '100+', label: 'Government collaborations' },
    { value: '10+', label: 'Years of domain expertise' },
    { value: '99.6%', label: 'Uptime across platforms' },
  ];
}
