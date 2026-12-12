import { Component, ViewEncapsulation } from '@angular/core';
import { ElementorPage } from '../../shared/elementor-page';
import { PageHeader } from '../../shared/page-header/page-header';
import { PageFooter } from '../../shared/page-footer/page-footer';
import { Reveal } from '../../shared/reveal';
import { Flipbook } from './flipbook/flipbook';

/** The company brochure as a book that turns its pages on scroll, with the PDF to download. */
@Component({
  selector: 'app-brochure',
  templateUrl: './brochure.html',
  styleUrl: './brochure.scss',
  encapsulation: ViewEncapsulation.None,
  preserveWhitespaces: true,
  imports: [PageHeader, PageFooter, Reveal, Flipbook],
})
export class Brochure extends ElementorPage {
  protected readonly themeId = 'brochure';

  /** The PDF in public/, and the name it downloads as. */
  protected readonly pdf = {
    url: '/RSPL%20Booklet_16072025.pdf',
    fileName: 'Responscity-Brochure.pdf',
    size: '14.6 MB',
  };

  /** The PDF's 32 pages as images, rendered from it at 849×1200. */
  protected readonly pages = Array.from(
    { length: 32 },
    (_, i) => `/images/brochure/page-${String(i + 1).padStart(2, '0')}.jpg`,
  );

  protected scrollTo(target: HTMLElement): void {
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}
