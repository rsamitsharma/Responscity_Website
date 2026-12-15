import { HttpClient } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { environment } from '../../../../environment/environment';
import { Reveal } from '../../../shared/reveal';

interface ContactResponse {
  ok: boolean;
  message: string;
  delivered: boolean;
}

// "Got a project? Let's talk": the ways to reach us and the head office beside the enquiry form.
// This is the site's contact page: every "Contact us" link lands here, at #contact, and the old
// /contact/ address redirects to it.
@Component({
  selector: 'app-home-contact',
  templateUrl: './contact.html',
  styleUrl: './contact.scss',
  imports: [Reveal],
})
export class ContactSection {
  private readonly http = inject(HttpClient);

  /** Ways to reach us, each with a stroke icon (24 × 24 paths). */
  protected readonly channels = [
    {
      label: 'Call the office',
      value: '+91 261 2513991',
      href: 'tel:+912612513991',
      // A building
      icon: ['M4 21V5a1 1 0 0 1 1-1h9a1 1 0 0 1 1 1v16', 'M15 10h4a1 1 0 0 1 1 1v10', 'M3 21h18', 'M8 8h3M8 12h3M8 16h3'],
    },
    {
      label: 'Client support',
      value: '+91 992 532 2426',
      href: 'tel:+919925322426',
      // A phone
      icon: [
        'M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 ' +
          '4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c' +
          '.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z',
      ],
    },
    {
      label: 'Email us',
      value: 'hello@responscity.com',
      href: 'mailto:hello@responscity.com',
      // An envelope
      icon: ['M3 6a1 1 0 0 1 1-1h16a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z', 'm3 7 9 6 9-6'],
    },
  ];

  protected readonly office = {
    name: 'Responscity Systems (P.) Ltd.',
    address: 'J 25, Gujarat Hira Bourse, Gem & Jewellery Park, Ichchhapore, Surat, India 394510',
    directions: 'https://maps.app.goo.gl/etFFbUYphwUbsdBcA',
  };

  // The services on the Solutions page, grouped the same way; the choice is the email's "Project".
  protected readonly projectGroups: { label: string; projects: string[] }[] = [
    {
      label: 'Cities & governance',
      projects: ['Smart City Management', 'e-Governance Solutions', 'Citizen Connect'],
    },
    {
      label: 'Disaster & emergency response',
      projects: [
        'Disaster Management Systems',
        'IoT-Based Disaster Management Devices',
        'Disaster Command Center',
      ],
    },
    {
      label: 'Industry & sport',
      projects: [
        'Industrial Waste Management',
        'Kudo Tournament Management',
        'Gym & Fitness Club Management',
        'Martial Arts Academy Management',
      ],
    },
  ];
  protected readonly busy = signal(false);
  protected readonly result = signal<{ ok: boolean; text: string } | null>(null);

  protected async send(event: SubmitEvent): Promise<void> {
    event.preventDefault();
    const form = event.target as HTMLFormElement;
    // The browser's own required / type=email checks first, so the user gets
    // the native bubbles instead of a round trip.
    if (this.busy() || !form.reportValidity()) return;

    const data = new FormData(form);
    const text = (name: string) => String(data.get(name) ?? '').trim();
    const payload = {
      name: text('name'),
      email: text('email'),
      phone: text('phone'),
      project: text('project'),
      message: text('message') || undefined,
      nda: data.has('nda'),
      page: location.pathname,
    };

    this.busy.set(true);
    this.result.set(null);
    try {
      const res = await firstValueFrom(this.http.post<ContactResponse>(`${environment.url}/contact`, payload));
      form.reset();
      this.result.set({ ok: true, text: res.message });
    } catch {
      this.result.set({ ok: false, text: 'Sorry, the request could not be sent. Please try again.' });
    } finally {
      this.busy.set(false);
    }
  }
}
