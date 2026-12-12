import { Component } from '@angular/core';
import { Reveal } from '../../../shared/reveal';

// "What we do": the company statement, one card per service and the technology we build with.
@Component({
  selector: 'app-home-solutions',
  templateUrl: './solutions.html',
  styleUrl: './solutions.scss',
  imports: [Reveal],
})
export class SolutionsSection {
  protected readonly cards = [
    {
      title: 'Smart City Management',
      text: 'Integrated platforms that optimize urban infrastructure, enhance public services, and promote sustainable development.',
      url: '/solutions/smart_city/',
      icon: 'smart-city',
    },
    {
      title: 'Disaster Management Systems',
      text: 'Comprehensive solutions for disaster preparedness, response, and recovery, ensuring community safety and resilience.',
      url: '/solutions/disaster_management/',
      icon: 'disaster-management',
    },
    {
      title: 'e-Governance Solutions',
      text: 'Digital platforms that streamline government services, enhance transparency, and improve citizen satisfaction.',
      url: '/solutions/e_governance/',
      icon: 'e-governance',
    },
    {
      title: 'IoT-Based Disaster Management Devices',
      text: 'An ecosystem of IoT-enabled devices that deliver real-time, ground-level data to help authorities act faster and smarter.',
      url: '/solutions/iotased_disaster_management/',
      icon: 'iot-devices',
    },
    {
      title: 'Disaster Command Center',
      text: 'A live command dashboard for industrial emergencies: incident alerts, QR reporting on site, L0–L4 escalation and vehicle dispatch.',
      url: '/solutions/dcc/',
      icon: 'dcc',
    },
    {
      title: 'Kudo Tournament Management',
      text: 'STRADIA runs Kudo championships end to end: registration, draws, ring schedules, live scoring, results and certificates.',
      url: '/solutions/kudo/',
      icon: 'kudo',
    },
    {
      title: 'Gym & Fitness Club Management',
      text: 'Member apps, websites and management systems for gyms and sports clubs, as built for Athletica Fitness: classes, plans, attendance and enquiries.',
      url: '/solutions/fitness/',
      icon: 'fitness',
    },
    {
      title: 'Industrial Waste Management',
      text: 'iWaste tracks industrial waste from pickup to the waste-to-energy plant: GPS-tracked trips, weighbridge and lab, fuel, power and billing.',
      url: '/solutions/iwaste/',
      icon: 'iwaste',
    },
    {
      title: 'Martial Arts Academy Management',
      text: 'Spartan runs a martial arts academy with many centres: enquiries, classes, face-scan attendance, belts and progress reports, fees, coaches’ commission and the kit shop.',
      url: '/solutions/martial-arts/',
      icon: 'martial-arts',
    },
  ];

  protected readonly technologies = ['JavaScript', 'TypeScript', 'Node.js', 'Angular', 'Ionic', 'NestJS', 'Python'];
}
