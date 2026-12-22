import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Component, DestroyRef, afterNextRender, inject, signal } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { environment } from '../../../../environment/environment';
import { Reveal } from '../../../shared/reveal';

interface ContactResponse {
  ok: boolean;
  message: string;
  delivered: boolean;
}

/** An addition question (e.g. "12 + 7 = ?") drawn as an SVG image by the server. */
interface CaptchaChallenge {
  id: string;
  image: string;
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
  private readonly destroyRef = inject(DestroyRef);
  private activeAudio: HTMLAudioElement | null = null;
  private activeAudioUrl: string | null = null;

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
  protected readonly captcha = signal<CaptchaChallenge | null>(null);
  protected readonly captchaLoading = signal(false);
  protected readonly captchaSpeaking = signal(false);
  protected readonly captchaError = signal<string | null>(null);

  constructor() {
    this.destroyRef.onDestroy(() => this.stopAudio());
    afterNextRender(() => {
      void this.loadCaptcha();
    });
  }

  protected async loadCaptcha(): Promise<void> {
    this.stopAudio();
    this.captchaLoading.set(true);
    this.captchaError.set(null);
    try {
      const challenge = await firstValueFrom(
        this.http.get<CaptchaChallenge>(`${environment.url}/contact/captcha`),
      );
      this.captcha.set(challenge);
    } catch {
      this.captcha.set(null);
      this.captchaError.set('Could not load CAPTCHA. Please click refresh to try again.');
    } finally {
      this.captchaLoading.set(false);
    }
  }

  protected async playCaptchaAudio(): Promise<void> {
    const challenge = this.captcha();
    if (!challenge || this.captchaSpeaking()) return;

    this.stopAudio();
    this.captchaSpeaking.set(true);
    this.captchaError.set(null);
    try {
      const wav = await firstValueFrom(
        this.http.get(`${environment.url}/contact/captcha/${encodeURIComponent(challenge.id)}/audio`, {
          responseType: 'blob',
        }),
      );
      const url = URL.createObjectURL(wav);
      const audio = new Audio(url);
      this.activeAudio = audio;
      this.activeAudioUrl = url;
      const cleanup = () => {
        this.stopAudio();
        this.captchaSpeaking.set(false);
      };
      audio.onended = cleanup;
      audio.onerror = () => {
        cleanup();
        this.captchaError.set('Could not play CAPTCHA audio. Please refresh the question.');
      };
      await audio.play();
    } catch (err) {
      this.stopAudio();
      this.captchaSpeaking.set(false);
      let message = 'Audio playback is unavailable right now. Please refresh the question.';
      if (err instanceof HttpErrorResponse && err.status === 404) {
        message = 'CAPTCHA expired. Please refresh to hear a new question.';
      }
      this.captchaError.set(message);
    }
  }

  private stopAudio(): void {
    if (this.activeAudio) {
      this.activeAudio.onended = null;
      this.activeAudio.onerror = null;
      this.activeAudio.pause();
      this.activeAudio = null;
    }
    if (this.activeAudioUrl) {
      URL.revokeObjectURL(this.activeAudioUrl);
      this.activeAudioUrl = null;
    }
  }

  protected async send(event: SubmitEvent): Promise<void> {
    event.preventDefault();
    const form = event.target as HTMLFormElement;
    // The browser's own required / type=email checks first, so the user gets
    // the native bubbles instead of a round trip.
    if (this.busy() || !form.reportValidity()) return;

    const challenge = this.captcha();
    if (!challenge) {
      this.captchaError.set('Please refresh the CAPTCHA and try again.');
      return;
    }

    const data = new FormData(form);
    const text = (name: string) => String(data.get(name) ?? '').trim();
    const payload = {
      name: text('name'),
      email: text('email'),
      phone: text('phone'),
      project: text('project'),
      message: text('message') || undefined,
      captchaId: challenge.id,
      captchaAnswer: text('captcha'),
      page: location.pathname,
    };

    this.busy.set(true);
    this.result.set(null);
    this.captchaError.set(null);
    try {
      const res = await firstValueFrom(this.http.post<ContactResponse>(`${environment.url}/contact`, payload));
      form.reset();
      this.result.set({ ok: true, text: res.message });
      void this.loadCaptcha();
    } catch (err) {
      const input = form.querySelector<HTMLInputElement>('#contact-captcha');
      if (input) input.value = '';
      let message = 'Sorry, the request could not be sent. Please try again.';
      if (err instanceof HttpErrorResponse) {
        const bodyMessage = err.error?.message;
        if (typeof bodyMessage === 'string' && bodyMessage.trim()) {
          message = bodyMessage;
        } else if (Array.isArray(bodyMessage) && bodyMessage.length) {
          message = bodyMessage.join(' ');
        }
      }
      this.result.set({ ok: false, text: message });
      void this.loadCaptcha();
    } finally {
      this.busy.set(false);
    }
  }
}
