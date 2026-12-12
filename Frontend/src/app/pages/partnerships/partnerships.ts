import { Component, ViewEncapsulation } from '@angular/core';
import { ElementorPage } from '../../shared/elementor-page';
import { PageHeader } from '../../shared/page-header/page-header';
import { PageFooter } from '../../shared/page-footer/page-footer';
import { CarouselLogo, LogoCarousel } from '../../shared/logo-carousel/logo-carousel';
import { CountUp } from '../../shared/count-up';
import { Reveal } from '../../shared/reveal';

interface Partnership {
  name: string;
  /** Kind of partnership, shown as a tag on the logo panel. */
  tag: string;
  title: string;
  paragraphs: string[];
  logo: { src: string; width: number; height: number };
  /** Logo display height in px, set per logo so they look about the same size. */
  size: number;
}

const UPLOADS = '/wp-content/uploads/';

/**
 * The "Partners & Certifications" page. Its URL is /partnerships/ — the menu
 * label differs from the slug, so the route keeps the slug the nav links
 * actually point at.
 */
@Component({
  selector: 'app-partnerships',
  templateUrl: './partnerships.html',
  styleUrl: './partnerships.scss',
  encapsulation: ViewEncapsulation.None,
  preserveWhitespaces: true,
  imports: [LogoCarousel, PageHeader, PageFooter, CountUp, Reveal],
})
export class Partnerships extends ElementorPage {
  protected readonly themeId = 'partnerships';

  protected readonly partnerships: Partnership[] = [
    {
      name: 'Intel',
      tag: 'Technology partner',
      title: 'Partnering with Intel to power the next generation of intelligent governance.',
      paragraphs: [
        'Responscity collaborates with Intel to embed high-performance computing and edge-processing capabilities ' +
          'into our smart city infrastructure.',
        'From real-time flood monitoring to responsive dashboards, Intel’s technology strengthens the speed, ' +
          'scalability, and reliability of our urban solutions.',
      ],
      logo: { src: `${UPLOADS}2025/07/2000px-Intel-logo.svg.png`, width: 2000, height: 1327 },
      size: 76,
    },
    {
      name: 'NASSCOM',
      tag: 'Industry membership',
      title: 'Proud member of NASSCOM, accelerating innovation in public service delivery.',
      paragraphs: [
        'As a recognized NASSCOM partner, Responscity aligns with India’s leading tech ecosystem to drive digital ' +
          'transformation in urban governance. Through industry collaboration and shared best practices, we continue ' +
          'to refine our platforms for greater efficiency and civic impact.',
      ],
      logo: { src: `${UPLOADS}2025/07/NASSCOM_logo.svg.png`, width: 2000, height: 314 },
      size: 34,
    },
    {
      name: 'Visa',
      tag: 'Payments partner',
      title: 'Partnered with Visa to enable secure, digital-first citizen transactions.',
      paragraphs: [
        'Responscity works with Visa to bring seamless and secure digital payment solutions to municipal platforms. ' +
          'Whether it’s property tax, utility bills, or service fees, citizens benefit from cashless convenience and ' +
          'trusted global-grade financial infrastructure.',
      ],
      logo: { src: `${UPLOADS}2025/07/Visa_Inc._logo.svg.png`, width: 2000, height: 648 },
      size: 48,
    },
    {
      name: 'Smart Dubai',
      tag: 'Government partner',
      title: 'Enabling connected governance with Smart Dubai.',
      paragraphs: [
        'In partnership with Smart Dubai, Responscity contributes to global innovation in urban digitalization.',
        'Our collaborative projects in citizen engagement and governance automation reflect a shared vision: ' +
          'smarter, more responsive cities that serve people better.',
      ],
      logo: { src: `${UPLOADS}2025/07/SmartDubai_Horizontal-1.png`, width: 898, height: 252 },
      size: 56,
    },
  ];

  protected readonly strategicPartners: CarouselLogo[] = [
    { src: 'dsoa-logo-1-r8dgrlixjvphhapgfeyzzqh6bi4rsgrncge3qjm29s.png', width: 196, height: 80, alt: 'Dubai Silicon Oasis Authority' },
    { src: 'ICICI_Bank_Logo-r8dgrhrksjkc6uux1dchprfbxynaxocpzxs5tfrmyo.png', width: 398, height: 80, alt: 'ICICI Bank' },
    { src: 'makani-icon1-r8dgrfvwevhrjmxnccj8krwer6wkia59boh6uvufb4.png', width: 215, height: 80, alt: 'Makani' },
    { src: 'BOB-r8dgre0817f6wf0dnbpzfsdhkf5u2vxsnf67wbx7nk.png', width: 142, height: 80, alt: 'Bank of Baroda' },
    { src: 'ATHLETICA-r8dgqu9m1oo64lt1ul6thfct3bv4l8rfkph0tiqha8.jpg', width: 223, height: 80, alt: 'Athletica Fitness' },
    { src: 'ACCUR8-Logo_White-r8dgqw5afcqqrtqbjm02mevqa3lv0myw8yrzs2noxs.png', width: 265, height: 80, alt: 'Accur8 Diamonds' },
    { src: 'ESRI_logo_logotype-r8dgrr5yovx7eyh9iherep1xvtcz2ne1d8b0m7dp8g.png', width: 195, height: 80, alt: 'Esri' },
    { src: 'IIM_Ahm-1-r8dgrs3svpyhqkfwcztdz6teh78cachrpcyi3hcb28.png', width: 80, height: 80, alt: 'IIM Ahmedabad' },
  ].map((logo) => ({ ...logo, src: `${UPLOADS}elementor/thumbs/${logo.src}` }));

  /** `count: false` keeps the year and the word from counting up. */
  protected readonly stats = [
    { value: '2016', label: 'The year we started', count: false },
    { value: '20,000+', label: 'Citizen interactions per month', count: true },
    { value: '100+', label: 'IoT devices deployed for public safety', count: true },
    { value: 'Awarded', label: 'For excellence in e-governance & disaster response', count: false },
  ];
}
