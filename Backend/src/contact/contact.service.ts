import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { EmailService } from '../services/email.service';
import { TemplateService } from '../services/template.service';
import { ContactRequestDto } from './dto/contact-request.dto';

export interface ContactResult {
    /** False when no mailbox is configured and the mail was only written to disk. */
    delivered: boolean;
    messageId?: string;
    previewFile?: string;
}

@Injectable()
export class ContactService {
    private readonly logger = new Logger(ContactService.name);

    constructor(
        private readonly email: EmailService,
        private readonly templates: TemplateService,
        private readonly config: ConfigService,
    ) { }

    async submit(dto: ContactRequestDto): Promise<ContactResult> {
        const subject = `New project enquiry: ${dto.name} — ${dto.project}`;

        const html = this.templates.render('contact-request', {
            subject,
            name: dto.name,
            email: dto.email,
            phone: dto.phone,
            project: dto.project,
            message: dto.message,
            nda: dto.nda ?? false,
            page: dto.page,
            receivedAt: new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }),
        });

        // Without EMAIL_USER/EMAIL_PASS there is nothing to authenticate with, so
        // the mail is rendered to disk instead. The caller is told which happened
        // rather than being shown a success it did not get.
        if (!this.email.isConfigured) {
            return { delivered: false, previewFile: this.writePreview(html) };
        }

        const to = this.config.get<string>('MAIL_TO') ?? 'parth6056@gmail.com';
        const info = await this.email.sendEmail(to, subject, html, true, { replyTo: dto.email });

        this.logger.log(`Enquiry from ${dto.email} sent to ${to} (${info.messageId})`);
        return { delivered: true, messageId: info.messageId };
    }

    private writePreview(html: string): string {
        const dir = join(process.cwd(), 'tmp', 'mail');
        if (!existsSync(dir)) mkdirSync(dir, { recursive: true });

        const file = join(dir, `${Date.now()}-contact-request.html`);
        writeFileSync(file, html, 'utf8');
        this.logger.warn(`EMAIL_USER/EMAIL_PASS not set — mail rendered to ${file} instead of sent.`);
        return file;
    }
}
