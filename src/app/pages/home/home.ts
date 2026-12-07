import { Component, ViewEncapsulation } from '@angular/core';
import { ElementorPage } from '../../shared/elementor-page';
import { PageHeader } from '../../shared/page-header/page-header';
import { PageFooter } from '../../shared/page-footer/page-footer';
import {
  CaseStudiesSection,
  ClientsSection,
  ContactSection,
  HeroSection,
  HighlightsSection,
  InsightsSection,
  IntroSection,
  PlatformsSection,
  SolutionsSection,
  StatsSection,
  TeamSection,
  TestimonialsSection,
} from './sections';

/**
 * The Responscity home page, assembled from one component per section.
 *
 * It uses the same shared header and footer as every other page; each content
 * section is plain HTML with Bootstrap classes and its own SCSS.
 */
@Component({
  selector: 'app-home',
  templateUrl: './home.html',
  styleUrl: './home.scss',
  encapsulation: ViewEncapsulation.None,
  preserveWhitespaces: true,
  imports: [
    PageHeader,
    PageFooter,
    HeroSection,
    IntroSection,
    SolutionsSection,
    CaseStudiesSection,
    PlatformsSection,
    ClientsSection,
    TestimonialsSection,
    HighlightsSection,
    StatsSection,
    TeamSection,
    InsightsSection,
    ContactSection,
  ],
})
export class Home extends ElementorPage {
  protected readonly themeId = 'home';
}
