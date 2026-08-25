import { Directive, ElementRef, HostListener, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { API_BASE_URL } from './api';

interface ContactResponse {
  ok: boolean;
  message: string;
  delivered: boolean;
}

/** Elementor names the fields by widget id, not by what they hold. */
const FIELD = {
  name: 'form_fields[name]',
  email: 'form_fields[email]',
  phone: 'form_fields[field_ade478b]',
  project: 'form_fields[field_40cefed]',
  message: 'form_fields[message]',
  nda: 'form_fields[field_8087b11]',
} as const;

/**
 * Submits the "Got a project — Let's talk" form to the backend.
 *
 * Hosted on the `<form>` that already exists in the copied markup, so the DOM
 * the theme styles is unchanged — same pattern as PageHeader / PageFooter.
 */
@Directive({
  selector: 'form.elementor-form[name="New Form"]',
})
export class ContactForm {
  private readonly host = inject<ElementRef<HTMLFormElement>>(ElementRef);
  private readonly http = inject(HttpClient);
  private submitting = false;

  @HostListener('submit', ['$event'])
  protected async onSubmit(event: Event): Promise<void> {
    event.preventDefault();
    if (this.submitting) return;

    const form = this.host.nativeElement;
    // The browser's own required/type=email checks first, so the user gets the
    // native bubbles instead of a round trip.
    if (!form.reportValidity()) return;

    const payload = {
      name: this.value(FIELD.name),
      email: this.value(FIELD.email),
      phone: this.value(FIELD.phone),
      project: this.value(FIELD.project),
      message: this.value(FIELD.message) || undefined,
      nda: this.checked(FIELD.nda),
      page: location.pathname,
    };

    this.setBusy(true);
    try {
      const res = await firstValueFrom(
        this.http.post<ContactResponse>(`${API_BASE_URL}/contact`, payload),
      );
      form.reset();
      this.showMessage('success', res.message);
    } catch {
      this.showMessage('danger', 'Sorry, the request could not be sent. Please try again.');
    } finally {
      this.setBusy(false);
    }
  }

  private field(name: string): HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement | null {
    return this.host.nativeElement.querySelector(`[name="${name}"]`);
  }

  private value(name: string): string {
    return this.field(name)?.value.trim() ?? '';
  }

  private checked(name: string): boolean {
    const field = this.field(name);
    return field instanceof HTMLInputElement ? field.checked : false;
  }

  private setBusy(busy: boolean): void {
    this.submitting = busy;
    this.host.nativeElement.querySelector('button[type="submit"]')?.toggleAttribute('disabled', busy);
  }

  private showMessage(kind: 'success' | 'danger', text: string): void {
    const form = this.host.nativeElement;
    form.querySelector('.elementor-message')?.remove();

    const message = document.createElement('div');
    message.className = `elementor-message elementor-message-${kind}`;
    message.setAttribute('role', 'alert');
    message.textContent = text;
    // The form sits on the blue panel and the theme's own message colours are
    // meant for a white background, so the colour is set here.
    message.style.cssText = `margin-top:14px; font-size:14px; color:${kind === 'success' ? '#c9f7d5' : '#ffd0cd'
      };`;
    form.append(message);
  }
}
