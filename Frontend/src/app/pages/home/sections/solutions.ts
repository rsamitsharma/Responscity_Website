import { Component } from '@angular/core';

/** "Pioneering solutions…": heading, the four solution cards and a link to all services. */
@Component({
  selector: 'app-home-solutions',
  templateUrl: './solutions.html',
  styleUrl: './solutions.scss',
})
export class SolutionsSection {
  protected readonly cards = [
    {
      title: 'Smart City Management',
      text: 'Integrated platforms that optimize urban infrastructure, enhance public services, and promote sustainable development.',
      url: '/solutions/smart_city/',
      icon: 'smart-city',
      iconSize: 45,
    },
    {
      title: 'Disaster Management Systems',
      text: 'Comprehensive solutions for disaster preparedness, response, and recovery, ensuring community safety and resilience.',
      url: '/solutions/disaster_management/',
      icon: 'disaster-management',
      iconSize: 45,
    },
    {
      title: 'e-Governance Solutions',
      text: 'Digital platforms that streamline government services, enhance transparency, and improve citizen satisfaction.',
      url: '/solutions/e_governance/',
      icon: 'e-governance',
      iconSize: 55,
    },
    {
      title: 'IoT-Based Disaster Management Devices',
      text: 'We deploy an ecosystem of IoT-enabled devices that deliver real-time, ground-level data to help authorities act faster and smarter. View all services',
      url: '/solutions/iotased_disaster_management/',
      icon: 'iot-devices',
      iconSize: 45,
    },
  ];
}
