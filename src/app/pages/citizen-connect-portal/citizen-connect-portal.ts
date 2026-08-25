import { Component, ViewEncapsulation } from '@angular/core';
import { ElementorPage } from '../../shared/elementor-page';
import { PageHeader } from '../../shared/page-header/page-header';
import { PageFooter } from '../../shared/page-footer/page-footer';

/**
 * The Citizen Connect Web Portal page (WordPress page 7179), reached from
 * "Citizen Connect Web Portal" under Services in the Solutions mega-menu.
 * Distinct from the Citizen Connect Mobile App case study at `/citizen_connect`.
 */
@Component({
  selector: 'app-citizen-connect-portal',
  templateUrl: './citizen-connect-portal.html',
  styleUrl: './citizen-connect-portal.scss',
  encapsulation: ViewEncapsulation.None,
  preserveWhitespaces: true,
  imports: [PageHeader, PageFooter],
})
export class CitizenConnectPortal extends ElementorPage {
  protected readonly themeId = 'industries__trashed/citizen_connect_portal';

  protected readonly bodyClasses =
    'wp-singular page-template page-template-elementor_header_footer page page-id-7179 ' +
    'page-child parent-pageid-542 wp-custom-logo wp-embed-responsive wp-theme-tecnologia ' +
    'esm-default full header-layout-logo-menu has-page-header no-middle-header ' +
    'responsive-layout has-post-thumbnail vamtam-is-elementor elementor-active ' +
    'elementor-pro-active vamtam-wc-cart-empty wc-product-gallery-slider-active ' +
    'vamtam-font-smoothing layout-full elementor-default elementor-template-full-width ' +
    'elementor-kit-5 elementor-page elementor-page-7179';
}
