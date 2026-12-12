import { Component } from '@angular/core';
import { ElementorPage } from '../../shared/elementor-page';
import { PageHeader } from '../../shared/page-header/page-header';
import { PageFooter } from '../../shared/page-footer/page-footer';
import {
  CaseStudiesSection,
  ClientsSection,
  ContactSection,
  HeroSection,
  InsightsSection,
  PlatformsSection,
  RecognitionSection,
  SolutionsSection,
  TeamSection,
} from './sections';

// The home page, assembled from one component per section inside the shared header and footer.
@Component({
  selector: 'app-home',
  templateUrl: './home.html',
  preserveWhitespaces: true,
  imports: [
    PageHeader,
    PageFooter,
    HeroSection,
    ClientsSection,
    SolutionsSection,
    PlatformsSection,
    CaseStudiesSection,
    RecognitionSection,
    TeamSection,
    InsightsSection,
    ContactSection,
  ],
})
export class Home extends ElementorPage {
  protected readonly themeId = 'home';
}
