import { Component, ViewEncapsulation } from '@angular/core';
import { ElementorPage } from '../../shared/elementor-page';
import { PageHeader } from '../../shared/page-header/page-header';
import { PageFooter } from '../../shared/page-footer/page-footer';

/** The Team page, using the site's own Elementor markup verbatim. */
@Component({
  selector: 'app-team',
  templateUrl: './team.html',
  styleUrl: './team.scss',
  encapsulation: ViewEncapsulation.None,
  preserveWhitespaces: true,
  imports: [PageHeader, PageFooter],
})
export class Team extends ElementorPage {
  protected readonly themeId = 'team';

  protected readonly bodyClasses =
    'wp-singular page-template-default page page-id-1295 page-parent wp-custom-logo ' +
    'wp-embed-responsive wp-theme-tecnologia esm-default full header-layout-logo-menu ' +
    'has-page-header no-middle-header responsive-layout has-post-thumbnail ' +
    'vamtam-is-elementor elementor-active elementor-pro-active vamtam-wc-cart-empty ' +
    'wc-product-gallery-slider-active vamtam-font-smoothing layout-full ' +
    'elementor-default elementor-kit-5 elementor-page elementor-page-1295 elementor-page-3780';
}
