import { Component, ViewEncapsulation } from '@angular/core';
import { ElementorPage } from '../../shared/elementor-page';
import { PageHeader } from '../../shared/page-header/page-header';
import { PageFooter } from '../../shared/page-footer/page-footer';
import { Reveal } from '../../shared/reveal';
import { ClutchRating } from '../../shared/clutch-rating/clutch-rating';
import { GoogleRating } from '../../shared/google-rating/google-rating';
import { CtaBand } from '../../shared/cta-band/cta-band';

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
  imports: [PageHeader, PageFooter, Reveal, ClutchRating, GoogleRating, CtaBand],
})
export class EGovernance extends ElementorPage {
  protected readonly themeId = 'solutions/e_governance';

  /** `icon` holds the stroke paths of a 24×24 line icon. */
  protected readonly benefits = [
    {
      title: 'Modular & scalable',
      text: 'Tailor solutions to your city or municipality’s specific needs.',
      icon: ['M12 2 2 7l10 5 10-5-10-5z', 'M2 17l10 5 10-5', 'M2 12l10 5 10-5'],
    },
    {
      title: 'Transparent & compliant',
      text: 'Built for accountability and regulatory alignment.',
      icon: ['M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z', 'M9 12l2 2 4-4'],
    },
    {
      title: 'Citizen-first approach',
      text: 'Designed to strengthen trust between government and the people.',
      icon: ['M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2', 'M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z'],
    },
    {
      title: 'Seamless integration',
      text: 'Compatible with existing IT infrastructure and services.',
      icon: [
        'M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71',
        'M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71',
      ],
    },
  ];

  /**
   * The three figures that were chart images. `highlight` is the part shown in
   * red, between `before` and `after`.
   */
  protected readonly facts = [
    {
      label: 'Globally',
      before: '67% of consumers now complain through ',
      highlight: 'social media.',
      after: '',
      source: 'J D Power & Associates, 2015',
      icon: ['M16 2H8a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2z', 'M11 18h2', 'M9 7h6', 'M9 11h4'],
    },
    {
      label: 'In 2015–16',
      before: 'India ',
      highlight: 'spent',
      after: ' Rs. 1,190.53 crore on advertising welfare schemes.',
      source: 'The Economic Times',
      icon: [
        'M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z',
        'M12 9v4',
        'M12 17h.01',
      ],
    },
    {
      label: 'Globally',
      before: 'From 1995–2015, floods have caused the most ',
      highlight: 'damage.',
      after: '',
      source: 'UNISDR / CRED',
      icon: [
        'M4 11l8-6 8 6',
        'M6 9.5V15h12V9.5',
        'M2 19.5c2 0 2-1.5 4-1.5s2 1.5 4 1.5 2-1.5 4-1.5 2 1.5 4 1.5 2-1.5 4-1.5',
      ],
    },
  ];

  protected readonly modules = [
    {
      icon: 'e-auction',
      title: 'E-Auction Platform',
      text:
        'A real-time, dynamic auction system designed for transparency and efficiency. Administrators and verified ' +
        'sellers can create, manage, and host auction events seamlessly, while bidders enjoy instant notifications ' +
        'and live bidding experiences.',
    },
    {
      icon: 'pension-management',
      title: 'Pension Management',
      text:
        'Simplify pension distribution with a secure, compliant, and user-friendly interface. Our module ensures ' +
        'timely disbursement, beneficiary verification, and accurate recordkeeping—enhancing trust and reducing ' +
        'administrative overhead.',
    },
    {
      icon: 'citizen-connect',
      title: 'Citizen Connect with DHI',
      text:
        'An intelligent, multi-channel communication system linked with our Digital House Identification (DHI) ' +
        'technology. Broadcast critical information—events, alerts, notices—directly to households and build ' +
        'stronger citizen trust through real-time engagement.',
    },
    {
      icon: 'accounts-finance',
      title: 'Accounts & Finance Automation',
      text:
        'A robust financial backbone for public institutions. Track income, expenses, transfers, and generate ' +
        'automated utility bills based on defined time cycles—ensuring accuracy, auditability, and compliance.',
    },
    {
      icon: 'tax-revenue',
      title: 'Tax & Revenue System',
      text:
        'Digitize and simplify taxation processes. Our module automates calculations, tracks collections, and ' +
        'offers insightful dashboards for better fiscal planning. Improve compliance and streamline collections—all ' +
        'from one centralized system.',
    },
    {
      icon: 'grievance-management',
      title: 'Grievance Management with DHI',
      text:
        'Enable residents to voice concerns quickly and efficiently. Our DHI-integrated grievance system enhances ' +
        'accountability, speeds up resolution, and encourages citizens to participate more actively in ' +
        'governance—while helping increase paid service adoption.',
    },
  ];

  /** Plain `href="#…"` links resolve against the base href, so scroll in code. */
  protected scrollTo(target: HTMLElement): void {
    target.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }
}
