import { Component } from '@angular/core';

/**
 * The "Reviewed on Clutch ★★★★★ · 31 reviews" badge. The host is a wrapping
 * flex row; the page sets its width and any spacing around it.
 */
@Component({
  selector: 'app-clutch-rating',
  templateUrl: './clutch-rating.html',
  styleUrl: './clutch-rating.scss',
})
export class ClutchRating {
  protected readonly profile = 'https://clutch.co/profile/red-key-solutions#summary';
}
