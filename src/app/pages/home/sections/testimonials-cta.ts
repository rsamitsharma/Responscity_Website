import { Component, ViewEncapsulation } from '@angular/core';

/**
 * "View all reviews" link.
 *
 * Live points this at `https://clutch.co/profile/red-key-solutions#summary`
 * (`target="_blank"`) — a Tecnologia demo leftover: Red Key Solutions is the
 * demo agency, not Responscity. It opened a new tab to a stranger's Clutch
 * profile, which reads as "the button does nothing". Repointed at the site's
 * own reviews page; the real fix is the button's link in Elementor.
 */
@Component({
  selector: 'section[data-id="f6cabf7"]',
  templateUrl: './testimonials-cta.html',
  styleUrl: './testimonials-cta.scss',
  encapsulation: ViewEncapsulation.None,
  preserveWhitespaces: true,
})
export class TestimonialsCtaSection {}
