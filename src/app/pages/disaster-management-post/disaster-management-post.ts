import { Component, ViewEncapsulation } from '@angular/core';
import { ElementorPage } from '../../shared/elementor-page';
import { PageHeader } from '../../shared/page-header/page-header';
import { PageFooter } from '../../shared/page-footer/page-footer';

/**
 * The Disaster Management System case study (WordPress post 2808 on the
 * single-post template 6593), linked from Industry Focus in the Solutions
 * mega-menu and from the case-study grids. Distinct from the two Disaster
 * Management *pages* at `/solutions/disaster_management` (469) and
 * `/industries__trashed/disaster_management` (7181).
 */
@Component({
  selector: 'app-disaster-management-post',
  templateUrl: './disaster-management-post.html',
  styleUrl: './disaster-management-post.scss',
  encapsulation: ViewEncapsulation.None,
  preserveWhitespaces: true,
  imports: [PageHeader, PageFooter],
})
export class DisasterManagementPost extends ElementorPage {
  protected readonly themeId = 'disaster_management';

  protected readonly bodyClasses =
    'wp-singular post-template post-template-elementor_theme single single-post ' +
    'postid-2808 single-format-standard wp-custom-logo wp-embed-responsive ' +
    'wp-theme-tecnologia esm-default full header-layout-logo-menu has-page-header ' +
    'no-middle-header responsive-layout has-post-thumbnail single-post-one-column ' +
    'vamtam-is-elementor elementor-active elementor-pro-active vamtam-wc-cart-empty ' +
    'wc-product-gallery-slider-active vamtam-font-smoothing layout-full ' +
    'elementor-default elementor-kit-5 elementor-page elementor-page-2808 elementor-page-6593';
}
