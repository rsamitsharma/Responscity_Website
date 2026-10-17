import { NgTemplateOutlet } from '@angular/common';
import { Component, ViewEncapsulation } from '@angular/core';
import { ElementorPage } from '../../shared/elementor-page';
import { PageHeader } from '../../shared/page-header/page-header';
import { PageFooter } from '../../shared/page-footer/page-footer';
import { ClutchRating } from '../../shared/clutch-rating/clutch-rating';
import { Reveal } from '../../shared/reveal';

interface Logo {
  /** Caption; a `\n` marks a forced line break. */
  name: string;
  file: string;
  width: number;
  height: number;
  /** Taller logos get a 172px box (and less padding above); others 125px. */
  tall?: boolean;
  /** Stretch to the tile's full width instead of the image's own width. */
  fill?: boolean;
}

interface Testimonial {
  quote: string;
  author: string;
}

/**
 * The "Partners & Clients" page. Its URL is /reviews-awards/ — the menu label
 * was changed in WordPress but the slug never was, so the route has to keep the
 * original slug for the nav links (and the active-link marking) to resolve.
 */
@Component({
  selector: 'app-reviews-awards',
  templateUrl: './reviews-awards.html',
  styleUrl: './reviews-awards.scss',
  encapsulation: ViewEncapsulation.None,
  preserveWhitespaces: true,
  imports: [NgTemplateOutlet, ClutchRating, PageHeader, PageFooter, Reveal],
})
export class ReviewsAwards extends ElementorPage {
  protected readonly themeId = 'reviews-awards';
  protected readonly uploads = '/wp-content/uploads/2025/07/';

  /** Client logos, four to a row. */
  protected readonly clients: Logo[][] = [
    [
      { name: 'GOVERNMENT OF\nGUJARAT', file: 'Valsad_Logo-1.png', width: 300, height: 510, fill: true },
      { name: 'SILVASSA MUNICIPAL\nCOUNCIL', file: 'smc_silvassa-1.png', width: 350, height: 290, fill: true },
      { name: 'VAPI MUNICIPAL\nCOUNCIL', file: 'Vapi_Logo_Trans.png', width: 664, height: 494, fill: true },
      { name: 'ATHLETICA FITNESS', file: 'ATHLETICA.jpg', width: 223, height: 80, tall: true },
    ],
    [
      { name: 'ACCUR8 DIAMONDS PVT. LTD.', file: 'ACCUR8-Logo_White.png', width: 1024, height: 309, tall: true },
      { name: 'DAMAN MUNICIPAL\nCOUNCIL', file: 'logo-daman3.png', width: 385, height: 80, tall: true },
      { name: 'MCQ', file: 'Gurugram_logo.png', width: 135, height: 50, tall: true, fill: true },
      { name: 'DUBAI AIRPORT\nFREEZONE', file: 'DAFZA1-1.png', width: 709, height: 369, tall: true },
    ],
    [
      { name: 'R.I.T DUBAI', file: 'RIT_Duba.png', width: 1024, height: 631, tall: true },
      { name: 'MEYDAN', file: 'Meydan.png', width: 350, height: 235, tall: true },
      { name: 'DTEC', file: 'DTec_Logo.png', width: 497, height: 201, tall: true, fill: true },
      { name: 'SILICON HEIGHTS - II', file: 'DAFZA1-1.png', width: 709, height: 369, tall: true },
    ],
  ];

  /** Partner logos, four to a row; `null` is an empty slot, kept because it stacks
   *  into a 1px sliver on narrow screens exactly as on the live site. */
  protected readonly partners: (Logo | null)[][] = [
    [
      { name: 'BANK OF BARODA', file: 'BOB.png', width: 300, height: 168, fill: true },
      { name: 'MAKAN', file: 'makani-icon1.png', width: 483, height: 179, fill: true },
      { name: 'ICICI BANK', file: 'ICICI_Bank_Logo.png', width: 1024, height: 206, fill: true },
      { name: 'SMART DUBAI', file: 'SmartDubai_Horizontal-1.png', width: 898, height: 252, tall: true },
    ],
    [
      { name: 'DUBAI SILICON OASIS AUTHORITY', file: 'dsoa-logo-1.png', width: 440, height: 179, tall: true },
      { name: 'VISA', file: 'Visa_Inc._logo.svg.png', width: 1024, height: 332, tall: true },
      { name: 'INTEL', file: '2000px-Intel-logo.svg.png', width: 1024, height: 679, tall: true, fill: true },
      { name: 'IIM AHMEDABAD', file: 'IIM_Ahm-1.png', width: 300, height: 300, tall: true },
    ],
    [
      { name: 'NASSCOM', file: 'NASSCOM_logo.svg.png', width: 1024, height: 161, tall: true },
      { name: 'ESRI', file: 'ESRI_logo_logotype.png', width: 1024, height: 419, tall: true },
      null,
      null,
    ],
  ];

  /** Testimonials, three to a row. */
  protected readonly testimonials: Testimonial[][] = [
    [
      {
        quote:
          'Responscity’s DHI system has brought remarkable clarity to our municipal records. Citizen complaints are ' +
          'now easier to track and resolve.',
        author: '— Suresh Patil, Municipal IT Officer, Silvassa',
      },
      {
        quote:
          'The flood alert system they installed helped us evacuate in time during heavy rainfall last year. Truly ' +
          'life-saving tech.',
        author: '— Anita Deshmukh, Resident, Bharuch',
      },
      {
        quote:
          '“Our tax collection efficiency improved significantly after integrating Responscity’s property tax ' +
          'module. Highly recommended for ULBs.”',
        author: '— Ravi Shah, Revenue Head, Daman Municipal Council',
      },
    ],
    [
      {
        quote:
          '“With the Citizen Connect app, complaints are resolved faster and communication with the public has ' +
          'never been this transparent.”',
        author: '— Manoj Kumar, Ward Officer, Dadra Nagar Haveli',
      },
      {
        quote:
          '“Smart boom barriers installed in low-lying zones helped prevent multiple accidents last monsoon. The ' +
          'automation works flawlessly.”',
        author: '— Jyoti Mehra, Disaster Management Coordinator, Valsad',
      },
      {
        quote:
          '“We’ve seen increased civic participation through the feedback and poll modules. Citizens feel ' +
          'heard—and that matters.”',
        author: '— Neelam Rathi, Public Relations Officer, Silvassa Smart City Ltd.',
      },
    ],
  ];
}
