import { Component } from '@angular/core';

const LOGOS = [
  { src: 'smc_silvassa.png', width: 350, height: 290, alt: 'Silvassa Municipal Council' },
  { src: 'DAFZA1.png', width: 709, height: 369, alt: 'Dubai Airport Freezone (DAFZA)' },
  { src: 'SmartDubai_Horizontal.png', width: 898, height: 252, alt: 'Smart Dubai' },
  { src: 'dsoa-logo.png', width: 440, height: 179, alt: 'Dubai Silicon Oasis Authority' },
  { src: 'Visa_Inc._logo.svg_.png', width: 2000, height: 648, alt: 'Visa' },
  { src: '2000px-Intel-logo.svg_.png', width: 2000, height: 1327, alt: 'Intel' },
  { src: 'IIM_Ahm.png', width: 300, height: 300, alt: 'IIM Ahmedabad' },
  { src: 'NASSCOM_logo.svg_.png', width: 2000, height: 314, alt: 'NASSCOM' },
];

// "Trusted by" strip: client logos crawling right to left, greyed until hovered.
@Component({
  selector: 'app-home-clients',
  templateUrl: './clients.html',
  styleUrl: './clients.scss',
})
export class ClientsSection {
  // Each logo gets about the same visual area: wide marks are drawn shorter than square ones.
  protected readonly logos = LOGOS.map((logo) => ({
    ...logo,
    shown: Math.min(56, Math.round(60 / Math.sqrt(logo.width / logo.height))),
  }));

  // The strip is rendered twice so the loop has no seam.
  protected readonly loops = [false, true];
}
