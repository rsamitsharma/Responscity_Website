import { Component, ViewEncapsulation } from '@angular/core';
import { ElementorPage } from '../../shared/elementor-page';
import { PageHeader } from '../../shared/page-header/page-header';
import { PageFooter } from '../../shared/page-footer/page-footer';

/**
 * The "How Digital House Identification (DHI) is Transforming Urban Governance"
 * post — the article the "Digital Transformation" card in the Solutions
 * mega-menu opens, and the featured story on Blog and Case studies.
 *
 * Its slug is inherited from a long-replaced Tecnologia demo post
 * ("how-startups-are-cutting-cloud-costs…"); the title was rewritten in
 * WordPress but the permalink never was, and every link on the site points at
 * the old one, so the route has to keep it.
 */
@Component({
  selector: 'app-dhi-post',
  templateUrl: './dhi-post.html',
  styleUrl: './dhi-post.scss',
  encapsulation: ViewEncapsulation.None,
  preserveWhitespaces: true,
  imports: [PageHeader, PageFooter],
})
export class DhiPost extends ElementorPage {
  // Must match `data-page-theme` in index.html, which the entry-URL script
  // derives from the first path segment — so it is the slug, not the folder.
  protected readonly themeId =
    'how-startups-are-cutting-cloud-costs-renegotiating-deals-with-service-providers';

  protected readonly bodyClasses =
    'wp-singular post-template-default single single-post postid-8435 ' +
    'single-format-standard wp-custom-logo wp-embed-responsive wp-theme-tecnologia ' +
    'esm-default full header-layout-logo-menu has-page-header no-middle-header ' +
    'responsive-layout has-post-thumbnail single-post-one-column vamtam-is-elementor ' +
    'elementor-active elementor-pro-active vamtam-wc-cart-empty ' +
    'wc-product-gallery-slider-active vamtam-font-smoothing layout-full ' +
    'elementor-default elementor-kit-5 elementor-page elementor-page-8435 elementor-page-6593';
}
