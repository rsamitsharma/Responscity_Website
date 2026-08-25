import { Component, ViewEncapsulation } from '@angular/core';
import { ElementorPage } from '../../shared/elementor-page';
import { PageHeader } from '../../shared/page-header/page-header';
import { PageFooter } from '../../shared/page-footer/page-footer';

/** The "Why us" page, using the site's own Elementor markup verbatim. */
@Component({
  selector: 'app-why-us',
  templateUrl: './why-us.html',
  styleUrl: './why-us.scss',
  encapsulation: ViewEncapsulation.None,
  preserveWhitespaces: true,
  imports: [PageHeader, PageFooter],
})
export class WhyUs extends ElementorPage {
  protected readonly themeId = 'why-us';

  protected readonly bodyClasses =
    'wp-singular page-template-default page page-id-2218 wp-custom-logo ' +
    'wp-embed-responsive wp-theme-tecnologia esm-default full header-layout-logo-menu ' +
    'has-page-header no-middle-header responsive-layout has-post-thumbnail ' +
    'vamtam-is-elementor elementor-active elementor-pro-active vamtam-wc-cart-empty ' +
    'wc-product-gallery-slider-active vamtam-font-smoothing layout-full ' +
    'elementor-default elementor-kit-5 elementor-page elementor-page-2218 elementor-page-3780';
}
