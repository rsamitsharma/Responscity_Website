import { Component, ViewEncapsulation } from '@angular/core';
import { ElementorPage } from '../../shared/elementor-page';
import { PageHeader } from '../../shared/page-header/page-header';
import { PageFooter } from '../../shared/page-footer/page-footer';

/** The Careers page, using the site's own Elementor markup verbatim. */
@Component({
  selector: 'app-careers',
  templateUrl: './careers.html',
  styleUrl: './careers.scss',
  encapsulation: ViewEncapsulation.None,
  preserveWhitespaces: true,
  imports: [PageHeader, PageFooter],
})
export class Careers extends ElementorPage {
  protected readonly themeId = 'careers';

  protected readonly bodyClasses =
    'wp-singular page-template-default page page-id-1298 wp-custom-logo ' +
    'wp-embed-responsive wp-theme-tecnologia esm-default full header-layout-logo-menu ' +
    'has-page-header no-middle-header responsive-layout has-post-thumbnail ' +
    'vamtam-is-elementor elementor-active elementor-pro-active vamtam-wc-cart-empty ' +
    'wc-product-gallery-slider-active vamtam-font-smoothing layout-full ' +
    'elementor-default elementor-kit-5 elementor-page elementor-page-1298 elementor-page-3780';
}
