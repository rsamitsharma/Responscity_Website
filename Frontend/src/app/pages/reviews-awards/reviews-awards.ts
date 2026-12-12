import { NgTemplateOutlet } from '@angular/common';
import { Component, ViewEncapsulation } from '@angular/core';
import { ElementorPage } from '../../shared/elementor-page';
import { PageHeader } from '../../shared/page-header/page-header';
import { PageFooter } from '../../shared/page-footer/page-footer';
import { ClutchRating } from '../../shared/clutch-rating/clutch-rating';
import { Reveal } from '../../shared/reveal';

interface Logo {
  name: string;
  file: string;
  width: number;
  height: number;
  /** Display height in px, set per logo so they look about the same size. */
  size: number;
}

interface Testimonial {
  quote: string;
  name: string;
  role: string;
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

  protected readonly clients: Logo[] = [
    { name: 'Government of Gujarat', file: 'Valsad_Logo-1.png', width: 300, height: 510, size: 84 },
    { name: 'Silvassa Municipal Council', file: 'smc_silvassa-1.png', width: 350, height: 290, size: 80 },
    { name: 'Vapi Municipal Council', file: 'Vapi_Logo_Trans.png', width: 664, height: 494, size: 76 },
    { name: 'Athletica Fitness', file: 'ATHLETICA.jpg', width: 223, height: 80, size: 52 },
    { name: 'Accur8 Diamonds Pvt. Ltd.', file: 'ACCUR8-Logo_White.png', width: 1024, height: 309, size: 48 },
    { name: 'Daman Municipal Council', file: 'logo-daman3.png', width: 385, height: 80, size: 40 },
    { name: 'Dubai Airport Freezone', file: 'DAFZA1-1.png', width: 709, height: 369, size: 64 },
    { name: 'R.I.T Dubai', file: 'RIT_Duba.png', width: 1024, height: 631, size: 72 },
    { name: 'Meydan', file: 'Meydan.png', width: 350, height: 235, size: 72 },
    { name: 'Dtec', file: 'DTec_Logo.png', width: 497, height: 201, size: 56 },
    // TODO: this reuses the Dubai Airport Freezone logo; swap in Silicon Heights' own.
    { name: 'Silicon Heights - II', file: 'DAFZA1-1.png', width: 709, height: 369, size: 64 },
  ];

  protected readonly partners: Logo[] = [
    { name: 'Bank of Baroda', file: 'BOB.png', width: 300, height: 168, size: 80 },
    { name: 'Makani', file: 'makani-icon1.png', width: 483, height: 179, size: 52 },
    { name: 'ICICI Bank', file: 'ICICI_Bank_Logo.png', width: 1024, height: 206, size: 36 },
    { name: 'Smart Dubai', file: 'SmartDubai_Horizontal-1.png', width: 898, height: 252, size: 48 },
    { name: 'Dubai Silicon Oasis Authority', file: 'dsoa-logo-1.png', width: 440, height: 179, size: 56 },
    { name: 'Visa', file: 'Visa_Inc._logo.svg.png', width: 1024, height: 332, size: 40 },
    { name: 'Intel', file: '2000px-Intel-logo.svg.png', width: 1024, height: 679, size: 56 },
    { name: 'IIM Ahmedabad', file: 'IIM_Ahm-1.png', width: 300, height: 300, size: 76 },
    { name: 'NASSCOM', file: 'NASSCOM_logo.svg.png', width: 1024, height: 161, size: 28 },
    { name: 'Esri', file: 'ESRI_logo_logotype.png', width: 1024, height: 419, size: 48 },
  ];

  protected readonly testimonials: Testimonial[] = [
    {
      quote:
        'Responscity’s DHI system has brought remarkable clarity to our municipal records. Citizen complaints are ' +
        'now easier to track and resolve.',
      name: 'Suresh Patil',
      role: 'Municipal IT Officer, Silvassa',
    },
    {
      quote:
        'The flood alert system they installed helped us evacuate in time during heavy rainfall last year. Truly ' +
        'life-saving tech.',
      name: 'Anita Deshmukh',
      role: 'Resident, Bharuch',
    },
    {
      quote:
        'Our tax collection efficiency improved significantly after integrating Responscity’s property tax module. ' +
        'Highly recommended for ULBs.',
      name: 'Ravi Shah',
      role: 'Revenue Head, Daman Municipal Council',
    },
    {
      quote:
        'With the Citizen Connect app, complaints are resolved faster and communication with the public has never ' +
        'been this transparent.',
      name: 'Manoj Kumar',
      role: 'Ward Officer, Dadra Nagar Haveli',
    },
    {
      quote:
        'Smart boom barriers installed in low-lying zones helped prevent multiple accidents last monsoon. The ' +
        'automation works flawlessly.',
      name: 'Jyoti Mehra',
      role: 'Disaster Management Coordinator, Valsad',
    },
    {
      quote:
        'We’ve seen increased civic participation through the feedback and poll modules. Citizens feel heard—and ' +
        'that matters.',
      name: 'Neelam Rathi',
      role: 'Public Relations Officer, Silvassa Smart City Ltd.',
    },
  ];

  /** "Suresh Patil" → "SP", for the avatar. */
  protected initials(name: string): string {
    return name
      .split(/\s+/)
      .map((part) => part[0])
      .join('')
      .slice(0, 2)
      .toUpperCase();
  }
}
