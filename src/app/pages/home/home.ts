import { Component, ViewEncapsulation } from '@angular/core';
import { ElementorPage } from '../../shared/elementor-page';
import {
  AwardsSection,
  CaseStudiesCtaSection,
  CaseStudiesHeadingSection,
  CaseStudiesRowSection,
  CaseStudyWideSection,
  ClientsSection,
  ContactSection,
  HeroImageSection,
  HeroSection,
  InsightsHeadingSection,
  InsightsSection,
  IntroSection,
  MegaMenu1450Section,
  MegaMenu1607Section,
  MobileHeaderSection,
  PlatformsSection,
  SiteFooterSection,
  SiteHeaderSection,
  SolutionsCardsSection,
  SolutionsCtaSection,
  SolutionsHeadingSection,
  StatsHeadingSection,
  StatsSection,
  TeamHeadingSection,
  TeamSection,
  TechCareersSection,
  TestimonialsCtaSection,
  TestimonialsSection,
} from './sections';

/**
 * The Responscity home page, using the site's own Elementor markup verbatim.
 *
 * The page is assembled from the section components below. Each one is hosted
 * on the element that already exists in the markup (matched by its `data-id`),
 * so Angular adds no wrapper element and the rendered DOM is unchanged — which
 * is what keeps the theme stylesheet's selectors matching.
 *
 * Encapsulation is off because the styling comes from the site's global theme
 * bundle rather than component styles. preserveWhitespaces is on because
 * Angular's default whitespace stripping changes how inline content wraps.
 */
@Component({
  selector: 'app-home',
  templateUrl: './home.html',
  styleUrl: './home.scss',
  encapsulation: ViewEncapsulation.None,
  preserveWhitespaces: true,
  imports: [
    SiteHeaderSection,
    MobileHeaderSection,
    HeroSection,
    IntroSection,
    HeroImageSection,
    SolutionsHeadingSection,
    SolutionsCardsSection,
    SolutionsCtaSection,
    CaseStudiesHeadingSection,
    CaseStudiesRowSection,
    CaseStudyWideSection,
    CaseStudiesCtaSection,
    PlatformsSection,
    ClientsSection,
    TestimonialsSection,
    TestimonialsCtaSection,
    AwardsSection,
    TechCareersSection,
    StatsHeadingSection,
    StatsSection,
    TeamHeadingSection,
    TeamSection,
    InsightsHeadingSection,
    InsightsSection,
    ContactSection,
    SiteFooterSection,
    MegaMenu1450Section,
    MegaMenu1607Section,
  ],
})
export class Home extends ElementorPage {
  protected readonly themeId = 'home';

  protected readonly bodyClasses =
    'home wp-singular page-template-default page page-id-2055 wp-custom-logo ' +
    'wp-embed-responsive wp-theme-tecnologia esm-default full header-layout-logo-menu ' +
    'has-page-header no-middle-header responsive-layout vamtam-is-elementor ' +
    'elementor-active elementor-pro-active vamtam-wc-cart-empty ' +
    'wc-product-gallery-slider-active vamtam-font-smoothing layout-full ' +
    'elementor-default elementor-kit-5 elementor-page elementor-page-2055';
}
