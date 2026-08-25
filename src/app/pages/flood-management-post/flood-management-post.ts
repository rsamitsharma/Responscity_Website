import { Component, ViewEncapsulation } from '@angular/core';
import { ElementorPage } from '../../shared/elementor-page';
import { PageHeader } from '../../shared/page-header/page-header';
import { PageFooter } from '../../shared/page-footer/page-footer';

/**
 * "Why Every City Needs an IoT-Based Flood Management System" (WordPress post
 * 3595) — the Latest Insight card on home and the lead post on the blog.
 *
 * The slug is a leftover from the Tecnologia demo post it replaced
 * (`how-chat-gpt-is-revolutionizing-…`); every link on the site uses it, so it
 * is kept verbatim.
 */
@Component({
  selector: 'app-flood-management-post',
  templateUrl: './flood-management-post.html',
  styleUrl: './flood-management-post.scss',
  encapsulation: ViewEncapsulation.None,
  preserveWhitespaces: true,
  imports: [PageHeader, PageFooter],
})
export class FloodManagementPost extends ElementorPage {
  protected readonly themeId = 'how-chat-gpt-is-revolutionizing-the-way-we-find-information';

  protected readonly bodyClasses =
    'wp-singular post-template-default single single-post postid-3595 ' +
    'single-format-standard wp-custom-logo wp-embed-responsive wp-theme-tecnologia ' +
    'esm-default full header-layout-logo-menu has-page-header no-middle-header ' +
    'responsive-layout has-post-thumbnail single-post-one-column vamtam-is-elementor ' +
    'elementor-active elementor-pro-active vamtam-wc-cart-empty ' +
    'wc-product-gallery-slider-active vamtam-font-smoothing layout-full ' +
    'elementor-default elementor-kit-5 elementor-page elementor-page-3595 elementor-page-6593';
}
