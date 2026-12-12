import { Component, input } from '@angular/core';

/**
 * The navy "Have a project in mind?" card that closes the listing pages: a line
 * of text beside a contact button and the client-support number. The page sets
 * the space above it.
 */
@Component({
  selector: 'app-cta-band',
  templateUrl: './cta-band.html',
  styleUrl: './cta-band.scss',
})
export class CtaBand {
  readonly heading = input('Have a project in mind?');
  readonly text = input('Tell us a little about what you need and our team will get in touch with you.');

  protected readonly phone = { label: '+91 992 532 2426', href: 'tel:+919925322426' };
}
