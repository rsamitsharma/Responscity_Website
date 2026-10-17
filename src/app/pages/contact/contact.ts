import { Component, ViewEncapsulation } from '@angular/core';
import { ElementorPage } from '../../shared/elementor-page';
import { PageHeader } from '../../shared/page-header/page-header';
import { PageFooter } from '../../shared/page-footer/page-footer';
import { Reveal } from '../../shared/reveal';

/**
 * The Contact page (WordPress page 83), opened by "Contact Us" in the header
 * and the mobile menu.
 */
@Component({
  selector: 'app-contact',
  templateUrl: './contact.html',
  styleUrl: './contact.scss',
  encapsulation: ViewEncapsulation.None,
  preserveWhitespaces: true,
  imports: [PageHeader, PageFooter, Reveal],
})
export class Contact extends ElementorPage {
  protected readonly themeId = 'contact';

  protected readonly directions = 'https://maps.app.goo.gl/etFFbUYphwUbsdBcA';
}
  