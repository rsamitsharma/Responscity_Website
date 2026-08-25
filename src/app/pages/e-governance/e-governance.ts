import { Component, ViewEncapsulation } from '@angular/core';
import { ElementorPage } from '../../shared/elementor-page';
import { PageHeader } from '../../shared/page-header/page-header';
import { PageFooter } from '../../shared/page-footer/page-footer';

/**
 * The e-Governance Solutions page (WordPress page 471), reached from
 * "e-Governance Solutions" under Services in the Solutions mega-menu.
 */
@Component({
  selector: 'app-e-governance',
  templateUrl: './e-governance.html',
  styleUrl: './e-governance.scss',
  encapsulation: ViewEncapsulation.None,
  preserveWhitespaces: true,
  imports: [PageHeader, PageFooter],
})
export class EGovernance extends ElementorPage {
  protected readonly themeId = 'solutions/e_governance';

  protected readonly bodyClasses =
    'wp-singular page-template page-template-elementor_header_footer page page-id-471 ' +
    'page-child parent-pageid-465 wp-custom-logo wp-embed-responsive wp-theme-tecnologia ' +
    'esm-default full header-layout-logo-menu has-page-header no-middle-header ' +
    'responsive-layout vamtam-is-elementor elementor-active elementor-pro-active ' +
    'vamtam-wc-cart-empty wc-product-gallery-slider-active vamtam-font-smoothing ' +
    'layout-full elementor-default elementor-template-full-width elementor-kit-5 ' +
    'elementor-page elementor-page-471';
}
