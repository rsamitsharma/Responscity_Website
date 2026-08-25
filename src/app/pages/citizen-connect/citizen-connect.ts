import { Component, ViewEncapsulation } from '@angular/core';
import { ElementorPage } from '../../shared/elementor-page';
import { PageHeader } from '../../shared/page-header/page-header';
import { PageFooter } from '../../shared/page-footer/page-footer';

/**
 * The Citizen Connect Mobile App case study (WordPress post 2733, rendered by
 * the single-post template 6593), reached from the "Gaining Efficiency" card on
 * Solutions.
 */
@Component({
  selector: 'app-citizen-connect',
  templateUrl: './citizen-connect.html',
  styleUrl: './citizen-connect.scss',
  encapsulation: ViewEncapsulation.None,
  preserveWhitespaces: true,
  imports: [PageHeader, PageFooter],
})
export class CitizenConnect extends ElementorPage {
  protected readonly themeId = 'citizen_connect';

  protected readonly bodyClasses =
    'wp-singular post-template-default single single-post postid-2733 ' +
    'single-format-standard wp-custom-logo wp-embed-responsive wp-theme-tecnologia ' +
    'esm-default full header-layout-logo-menu has-page-header no-middle-header ' +
    'responsive-layout has-post-thumbnail single-post-one-column vamtam-is-elementor ' +
    'elementor-active elementor-pro-active vamtam-wc-cart-empty ' +
    'wc-product-gallery-slider-active vamtam-font-smoothing layout-full ' +
    'elementor-default elementor-kit-5 elementor-page elementor-page-2733 elementor-page-6593';
}
