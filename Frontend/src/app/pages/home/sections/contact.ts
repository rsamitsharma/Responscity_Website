import { HttpClient } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { API_BASE_URL } from '../../../shared/api';

interface ContactResponse {
  ok: boolean;
  message: string;
  delivered: boolean;
}

/** "Got a project? Let's talk": contact details and the enquiry form. */
@Component({
  selector: 'app-home-contact',
  templateUrl: './contact.html',
  styleUrl: './contact.scss',
})
export class ContactSection {
  private readonly http = inject(HttpClient);

  protected readonly projects = ['What is your requirement?', 'Disaster Management', 'Smart City Solution', 'Others'];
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
      const res = await firstValueFrom(this.http.post<ContactResponse>(`${API_BASE_URL}/contact`, payload));
      form.reset();
      this.result.set({ ok: true, text: res.message });
    } catch {
      this.result.set({ ok: false, text: 'Sorry, the request could not be sent. Please try again.' });
    } finally {
      this.busy.set(false);
    }
  }
}
