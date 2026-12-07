import { Component } from '@angular/core';

/** Client logos, crawling right-to-left without pause (stops while hovered). */
@Component({
  selector: 'app-home-clients',
  templateUrl: './clients.html',
  styleUrl: './clients.scss',
})
export class ClientsSection {
  protected readonly logos = [
    { src: 'smc_silvassa.png', width: 350, height: 290, alt: 'smc_silvassa' },
    { src: 'DAFZA1.png', width: 709, height: 369, alt: 'DAFZA1' },
    { src: 'SmartDubai_Horizontal.png', width: 898, height: 252, alt: 'SmartDubai_Horizontal' },
    { src: 'dsoa-logo.png', width: 440, height: 179, alt: 'dsoa-logo' },
    { src: 'Visa_Inc._logo.svg_.png', width: 2000, height: 648, alt: 'Visa_Inc._logo.svg' },
    { src: '2000px-Intel-logo.svg_.png', width: 2000, height: 1327, alt: '2000px-Intel-logo.svg' },
    { src: 'IIM_Ahm.png', width: 300, height: 300, alt: 'IIM_Ahm' },
    { src: 'NASSCOM_logo.svg_.png', width: 2000, height: 314, alt: 'NASSCOM_logo.svg' },
  ];

  /** The strip is rendered twice so the loop has no seam. */
  protected readonly loops = [false, true];
}
