import { Component, ViewEncapsulation } from '@angular/core';
import { ElementorPage } from '../../shared/elementor-page';
import { PageHeader } from '../../shared/page-header/page-header';
import { PageFooter } from '../../shared/page-footer/page-footer';

/**
 * The Citizen Connect Mobile App page (WordPress page 7177), reached from
 * "Citizen Connect Mobile App" under Services in the Solutions mega-menu.
 * Distinct from the case study of the same name at `/citizen_connect` (post
 * 2733), which covers the same product in the case-study template.
 */
@Component({
  selector: 'app-citizen-connect-mobile',
  templateUrl: './citizen-connect-mobile.html',
  styleUrl: './citizen-connect-mobile.scss',
  encapsulation: ViewEncapsulation.None,
  preserveWhitespaces: true,
  imports: [PageHeader, PageFooter],
})
export class CitizenConnectMobile extends ElementorPage {
  protected readonly themeId = 'industries__trashed/citizen_connect_mobile';

  protected readonly bodyClasses =
    'wp-singular page-template page-template-elementor_header_footer page page-id-7177 ' +
    'page-child parent-pageid-542 wp-custom-logo wp-embed-responsive wp-theme-tecnologia ' +
    'esm-default full header-layout-logo-menu has-page-header no-middle-header ' +
    'responsive-layout has-post-thumbnail vamtam-is-elementor elementor-active ' +
    'elementor-pro-active vamtam-wc-cart-empty wc-product-gallery-slider-active ' +
    'vamtam-font-smoothing layout-full elementor-default elementor-template-full-width ' +
    'elementor-kit-5 elementor-page elementor-page-7177';
}
