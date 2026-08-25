import { Component, ViewEncapsulation } from '@angular/core';
import { ElementorPage } from '../../shared/elementor-page';
import { PageHeader } from '../../shared/page-header/page-header';
import { PageFooter } from '../../shared/page-footer/page-footer';

/**
 * The Disaster Management solution page (WordPress page 469), reached from
 * "Disaster Management" under Services in the Solutions mega-menu. Distinct from
 * the older `/industries__trashed/disaster_management/` page (7181), which the
 * Solutions page's "Automation" card points at.
 */
@Component({
  selector: 'app-solutions-disaster-management',
  templateUrl: './solutions-disaster-management.html',
  styleUrl: './solutions-disaster-management.scss',
  encapsulation: ViewEncapsulation.None,
  preserveWhitespaces: true,
  imports: [PageHeader, PageFooter],
})
export class SolutionsDisasterManagement extends ElementorPage {
  protected readonly themeId = 'solutions/disaster_management';

  protected readonly bodyClasses =
    'wp-singular page-template page-template-elementor_header_footer page page-id-469 ' +
    'page-child parent-pageid-465 wp-custom-logo wp-embed-responsive wp-theme-tecnologia ' +
    'esm-default full header-layout-logo-menu has-page-header no-middle-header ' +
    'responsive-layout vamtam-is-elementor elementor-active elementor-pro-active ' +
    'vamtam-wc-cart-empty wc-product-gallery-slider-active vamtam-font-smoothing ' +
    'layout-full elementor-default elementor-template-full-width elementor-kit-5 ' +
    'elementor-page elementor-page-469';
}
