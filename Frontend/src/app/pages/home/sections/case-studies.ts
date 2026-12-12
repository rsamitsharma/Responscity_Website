import { Component } from '@angular/core';
import { Reveal } from '../../../shared/reveal';

// "Case studies": one large story beside two smaller ones, each a photo with its title over it.
@Component({
  selector: 'app-home-case-studies',
  templateUrl: './case-studies.html',
  styleUrl: './case-studies.scss',
  imports: [Reveal],
})
export class CaseStudiesSection {
  protected readonly studies = [
    {
      label: 'Disaster Management & Early Warning',
      title: 'Strengthening Disaster Response: Valsad & Bharuch, Gujarat',
      text: 'Real-time alerts, coordinated communication and crisis tools for district authorities.',
      url: '/disaster_management/',
      image: { src: '/images/home/cs-flood.jpg', width: 1200, height: 900 },
    },
    {
      label: 'Digital Home Identification',
      title: 'Smarter Living in Action: Silvassa Smart City',
      url: '/dhi/',
      image: { src: '/images/home/cs-silvassa.jpg', width: 1200, height: 800 },
    },
    {
      label: 'Smart City',
      title: 'Direct Access to Smarter Services: Citizen Connect',
      url: '/citizen_connect/',
      image: { src: '/images/home/cs-citizen-connect.jpg', width: 1200, height: 693 },
    },
  ];
}
