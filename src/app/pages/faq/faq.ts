import { Component, ViewEncapsulation } from '@angular/core';
import { ElementorPage } from '../../shared/elementor-page';
import { PageHeader } from '../../shared/page-header/page-header';
import { PageFooter } from '../../shared/page-footer/page-footer';
import { Reveal } from '../../shared/reveal';

interface FaqItem {
  question: string;
  answer: string;
}

/** The FAQ page: a sticky intro and help card beside a list of expandable questions. */
@Component({
  selector: 'app-faq',
  templateUrl: './faq.html',
  styleUrl: './faq.scss',
  encapsulation: ViewEncapsulation.None,
  preserveWhitespaces: true,
  imports: [PageHeader, PageFooter, Reveal],
})
export class Faq extends ElementorPage {
  protected readonly themeId = 'faq';

  protected readonly phone = { label: '+91 992 532 2426', href: 'tel:+919925322426' };

  protected readonly items: FaqItem[] = [
    {
      question: 'What is Responscity and what does it do?',
      answer:
        'Responscity is a technology company that builds smart governance and infrastructure solutions ' +
        'for urban bodies, including modules for disaster management, citizen engagement, taxation, and ' +
        'digital municipal services.',
    },
    {
      question: 'Who are your solutions designed for?',
      answer:
        'Our solutions are primarily designed for municipal corporations, city councils, and urban local ' +
        'bodies (ULBs), but can also be adapted for state-level departments and private smart township projects.',
    },
    {
      question: 'What is the Citizen Connect app?',
      answer:
        'Citizen Connect is our mobile application that allows residents to lodge complaints, pay taxes, ' +
        'request services, and give feedback—all from their smartphones. It’s fully integrated with the ' +
        'city’s digital infrastructure.',
    },
    {
      question: 'How does the Disaster Management System work?',
      answer:
        'Our IoT-powered system monitors real-time environmental data (like water levels), automates alerts ' +
        'through sirens and SMS, and coordinates emergency response teams—helping cities act faster during ' +
        'floods or crises.',
    },
    {
      question: 'Is your platform customizable for different cities?',
      answer:
        'Yes. Our modules are fully configurable based on the unique operational and demographic needs of ' +
        'each city or region.',
    },
    {
      question: 'Does Responscity offer training and onboarding support?',
      answer:
        'Absolutely. We provide hands-on training, onboarding documentation, and dedicated support to ensure ' +
        'your team can use our systems effectively from Day One.',
    },
    {
      question: 'Can citizens without smartphones access your services?',
      answer:
        'Yes. Our web portals and integrated offline support options ensure that all citizens—regardless of ' +
        'device access—can benefit from our services.',
    },
  ];
}
