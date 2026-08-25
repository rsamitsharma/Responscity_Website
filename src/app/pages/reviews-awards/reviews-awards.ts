import { Component, ViewEncapsulation } from '@angular/core';
import { ElementorPage } from '../../shared/elementor-page';
import { PageHeader } from '../../shared/page-header/page-header';
import { PageFooter } from '../../shared/page-footer/page-footer';

/**
 * The "Partners & Clients" page, using the site's own Elementor markup verbatim.
 * Its URL is /reviews-awards/ — the menu label was changed in WordPress but the
 * slug never was, so the route has to keep the original slug for the nav links
 * (and the active-link marking) to resolve.
 */
@Component({
  selector: 'app-reviews-awards',
  templateUrl: './reviews-awards.html',
  styleUrl: './reviews-awards.scss',
  encapsulation: ViewEncapsulation.None,
  preserveWhitespaces: true,
  imports: [PageHeader, PageFooter],
})
export class ReviewsAwards extends ElementorPage {
  protected readonly themeId = 'reviews-awards';

  protected readonly bodyClasses =
    'wp-singular page-template-default page page-id-1304 wp-custom-logo ' +
    'wp-embed-responsive wp-theme-tecnologia esm-default full header-layout-logo-menu ' +
    'has-page-header no-middle-header responsive-layout vamtam-is-elementor ' +
    'elementor-active elementor-pro-active vamtam-wc-cart-empty ' +
    'wc-product-gallery-slider-active vamtam-font-smoothing layout-full ' +
    'elementor-default elementor-kit-5 elementor-page elementor-page-1304 elementor-page-3780';
}
