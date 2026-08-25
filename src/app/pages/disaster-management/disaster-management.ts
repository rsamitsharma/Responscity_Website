import { Component, ViewEncapsulation } from '@angular/core';
import { ElementorPage } from '../../shared/elementor-page';
import { PageHeader } from '../../shared/page-header/page-header';
import { PageFooter } from '../../shared/page-footer/page-footer';

/**
 * The Disaster Management solution page (WordPress page 7181), reached from the
 * "Automation" card on Solutions and from the Solutions menu. Its URL keeps the
 * live site's `industries__trashed` parent slug because every link on the site
 * points there.
 */
@Component({
  selector: 'app-disaster-management',
  templateUrl: './disaster-management.html',
  styleUrl: './disaster-management.scss',
  encapsulation: ViewEncapsulation.None,
  preserveWhitespaces: true,
  imports: [PageHeader, PageFooter],
})
export class DisasterManagement extends ElementorPage {
  protected readonly themeId = 'industries__trashed/disaster_management';

  protected readonly bodyClasses =
    'wp-singular page-template page-template-elementor_header_footer page page-id-7181 ' +
    'page-child parent-pageid-542 wp-custom-logo wp-embed-responsive wp-theme-tecnologia ' +
    'esm-default full header-layout-logo-menu has-page-header no-middle-header ' +
    'responsive-layout has-post-thumbnail vamtam-is-elementor elementor-active ' +
    'elementor-pro-active vamtam-wc-cart-empty wc-product-gallery-slider-active ' +
    'vamtam-font-smoothing layout-full elementor-default elementor-template-full-width ' +
    'elementor-kit-5 elementor-page elementor-page-7181';
}
