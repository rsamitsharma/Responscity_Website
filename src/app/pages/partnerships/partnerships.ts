import { Component, ViewEncapsulation } from '@angular/core';
import { ElementorPage } from '../../shared/elementor-page';
import { PageHeader } from '../../shared/page-header/page-header';
import { PageFooter } from '../../shared/page-footer/page-footer';

/**
 * The "Partners & Certifications" page, using the site's own Elementor markup
 * verbatim. Its URL is /partnerships/ — the menu label differs from the slug,
 * so the route keeps the slug the nav links actually point at.
 */
@Component({
  selector: 'app-partnerships',
  templateUrl: './partnerships.html',
  styleUrl: './partnerships.scss',
  encapsulation: ViewEncapsulation.None,
  preserveWhitespaces: true,
  imports: [PageHeader, PageFooter],
})
export class Partnerships extends ElementorPage {
  protected readonly themeId = 'partnerships';

  protected readonly bodyClasses =
    'wp-singular page-template-default page page-id-1301 wp-custom-logo ' +
    'wp-embed-responsive wp-theme-tecnologia esm-default full header-layout-logo-menu ' +
    'has-page-header no-middle-header responsive-layout has-post-thumbnail ' +
    'vamtam-is-elementor elementor-active elementor-pro-active vamtam-wc-cart-empty ' +
    'wc-product-gallery-slider-active vamtam-font-smoothing layout-full ' +
    'elementor-default elementor-kit-5 elementor-page elementor-page-1301 elementor-page-3780';
}
