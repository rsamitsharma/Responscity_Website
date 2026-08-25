import { Component, ViewEncapsulation } from '@angular/core';
import { ElementorPage } from '../../shared/elementor-page';
import { PageHeader } from '../../shared/page-header/page-header';
import { PageFooter } from '../../shared/page-footer/page-footer';

/** The Case studies listing page, using the site's own Elementor markup verbatim. */
@Component({
  selector: 'app-case-studies',
  templateUrl: './case-studies.html',
  styleUrl: './case-studies.scss',
  encapsulation: ViewEncapsulation.None,
  preserveWhitespaces: true,
  imports: [PageHeader, PageFooter],
})
export class CaseStudies extends ElementorPage {
  protected readonly themeId = 'case-studies';

  protected readonly bodyClasses =
    'wp-singular page-template-default page page-id-97 wp-custom-logo ' +
    'wp-embed-responsive wp-theme-tecnologia esm-default full header-layout-logo-menu ' +
    'has-page-header no-middle-header responsive-layout vamtam-is-elementor ' +
    'elementor-active elementor-pro-active vamtam-wc-cart-empty ' +
    'wc-product-gallery-slider-active vamtam-font-smoothing layout-full ' +
    'elementor-default elementor-kit-5 elementor-page elementor-page-97 elementor-page-3780';
}
