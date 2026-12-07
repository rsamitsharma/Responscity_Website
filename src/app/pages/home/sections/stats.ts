import { Component } from '@angular/core';

/** "Driven by Data, Proven by Impact": the headline numbers (hidden on phones). */
@Component({
  selector: 'app-home-stats',
  templateUrl: './stats.html',
  styleUrl: './stats.scss',
})
export class StatsSection {
  protected readonly stats = [
    { value: '50+', unit: 'Cities', label: 'Empowered' },
    { value: '100+', unit: 'Government', label: 'Collaborations' },
    { value: '10+', unit: 'Years', label: 'Domain Expertise' },
    { value: '99.6%', unit: 'Uptime', label: 'Across Platforms' },
  ];
}
