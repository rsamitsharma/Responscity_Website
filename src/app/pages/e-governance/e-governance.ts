import { Component, ViewEncapsulation } from '@angular/core';
import { ElementorPage } from '../../shared/elementor-page';
import { PageHeader } from '../../shared/page-header/page-header';
import { PageFooter } from '../../shared/page-footer/page-footer';
import { Reveal } from '../../shared/reveal';
import { ScrollMotion } from '../../shared/scroll-motion';
import { ImageSlider, SliderImage } from '../../shared/image-slider/image-slider';
import { ClutchRating } from '../../shared/clutch-rating/clutch-rating';
import { GoogleRating } from '../../shared/google-rating/google-rating';

/**
 * The e-Governance Solutions page (WordPress page 471), reached from
 * "e-Governance Solutions" under Services in the Solutions mega-menu.
 */
@Component({
  selector: 'app-e-governance',
  templateUrl: './e-governance.html',
  styleUrl: './e-governance.scss',
  encapsulation: ViewEncapsulation.None,
  preserveWhitespaces: true,
  imports: [PageHeader, PageFooter, Reveal, ScrollMotion, ImageSlider, ClutchRating, GoogleRating],
})
export class EGovernance extends ElementorPage {
  protected readonly themeId = 'solutions/e_governance';

  /** Two columns of benefits under the intro. */
  protected readonly benefits = [
    [
      { title: 'Modular & Scalable', text: 'Tailor solutions to your city or municipality’s specific needs' },
      { title: 'Citizen-First Approach', text: 'Designed to strengthen trust between government and the people' },
    ],
    [
      { title: 'Transparent & Compliant', text: 'Built for accountability and regulatory alignment' },
      { title: 'Seamless Integration', text: 'Compatible with existing IT infrastructure and services' },
    ],
  ];

  protected readonly facts: SliderImage[] = [
    {
      src: '/wp-content/uploads/2025/07/chart-cm-1400x728-75-1.png',
      width: 1400,
      height: 728,
      alt: 'Globally, 67% of consumers now complain through social media. Source: J D Power & Associates, 2015',
    },
    {
      src: '/wp-content/uploads/2025/07/chart-cc-1400x728-56.png',
      width: 1400,
      height: 728,
      alt: 'In 2015–16 India spent Rs. 1,190.53 crore on advertising welfare schemes. Source: The Economic Times',
    },
    {
      src: '/wp-content/uploads/2025/07/chart-dm-2-1400x728-39.png',
      width: 1400,
      height: 728,
      alt: 'Globally, from 1995–2015, floods have caused most damage. Source: UNISDR / CRED',
    },
  ];

  protected readonly modules = [
    {
      icon: 'e-auction',
      size: 60,
      title: 'E-Auction Platform',
      text:
        'A real-time, dynamic auction system designed for transparency and efficiency. Administrators and verified ' +
        'sellers can create, manage, and host auction events seamlessly, while bidders enjoy instant notifications ' +
        'and live bidding experiences.',
    },
    {
      icon: 'pension-management',
      size: 65,
      title: 'Pension Management',
      text:
        'Simplify pension distribution with a secure, compliant, and user-friendly interface. Our module ensures ' +
        'timely disbursement, beneficiary verification, and accurate recordkeeping—enhancing trust and reducing ' +
        'administrative overhead.',
    },
    {
      icon: 'citizen-connect',
      size: 65,
      title: 'Citizen Connect with DHI',
      text:
        'An intelligent, multi-channel communication system linked with our Digital House Identification (DHI) ' +
        'technology. Broadcast critical information—events, alerts, notices—directly to households and build ' +
        'stronger citizen trust through real-time engagement.',
    },
    {
      icon: 'accounts-finance',
      size: 60,
      title: 'Accounts & Finance Automation',
      text:
        'A robust financial backbone for public institutions. Track income, expenses, transfers, and generate ' +
        'automated utility bills based on defined time cycles—ensuring accuracy, auditability, and compliance.',
    },
    {
      icon: 'tax-revenue',
      size: 60,
      title: 'Tax & Revenue System',
      text:
        'Digitize and simplify taxation processes. Our module automates calculations, tracks collections, and ' +
        'offers insightful dashboards for better fiscal planning. Improve compliance and streamline collections—all ' +
        'from one centralized system.',
    },
    {
      icon: 'grievance-management',
      size: 60,
      title: 'Grievance Management with DHI',
      text:
        'Enable residents to voice concerns quickly and efficiently. Our DHI-integrated grievance system enhances ' +
        'accountability, speeds up resolution, and encourages citizens to participate more actively in ' +
        'governance—while helping increase paid service adoption.',
    },
  ];
}
