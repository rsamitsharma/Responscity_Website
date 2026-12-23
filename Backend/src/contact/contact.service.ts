import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { EmailService } from '../services/email.service';
import { TemplateService } from '../services/template.service';
import { ContactRequestDto } from './dto/contact-request.dto';
import responscityLogo from '../templates/assets/responscity-logo.png';
import socialFacebook from '../templates/assets/social-facebook.png';
import socialLinkedin from '../templates/assets/social-linkedin.png';
import socialX from '../templates/assets/social-x.png';
import socialYoutube from '../templates/assets/social-youtube.png';

// The email's images travel inside it as inline attachments, so they show even where
// remote images are blocked. Each is a PNG in templates/assets, named by its cid;
// webpack builds them into dist/main.js as data URIs (see webpack.config.js).
const ASSETS: Record<string, string> = {
    'responscity-logo': responscityLogo,
    'social-facebook': socialFacebook,
    'social-linkedin': socialLinkedin,
    'social-x': socialX,
    'social-youtube': socialYoutube,
};
const LOGO = 'responscity-logo';

/** The company's profiles, as in the website footer, shown as icons in the email footer. */
const SOCIALS = [
    { label: 'LinkedIn', url: 'https://www.linkedin.com/company/responscitysystems/', image: 'social-linkedin' },
    { label: 'Facebook', url: 'https://www.facebook.com/Responscity/', image: 'social-facebook' },
    { label: 'YouTube', url: 'https://www.youtube.com/channel/UC21Kaykuv5ShRbjw61m1JGQ', image: 'social-youtube' },
    { label: 'X', url: 'https://x.com/responscity', image: 'social-x' },
];

const IMAGES = [LOGO, ...SOCIALS.map((social) => social.image)];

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
        const sending = this.email.isConfigured;
        // A sent mail points at its inline attachments; a preview on disk has none,
        // so it carries the images themselves.
        const src = (image: string) => (sending ? `cid:${image}` : this.dataUri(image));

        const context = {
            subject,
            name: dto.name,
            firstName: dto.name.trim().split(/\s+/)[0],
            email: dto.email,
            phone: dto.phone,
            project: dto.project,
            message: dto.message,
            // "12 Dec 2026, 10:46 am"
            receivedAt: new Date().toLocaleString('en-IN', {
                timeZone: 'Asia/Kolkata',
                dateStyle: 'medium',
                timeStyle: 'short',
            }),
            logoSrc: src(LOGO),
            socials: SOCIALS.map(({ label, url, image }) => ({ label, url, src: src(image) })),
        };
        const html = this.templates.render('contact-request', context);
        const text = this.templates.render('contact-request.text', context);

        // Without EMAIL_USER/EMAIL_PASS there is nothing to authenticate with, so
        // the mail is rendered to disk instead. The caller is told which happened
        // rather than being shown a success it did not get.
        if (!sending) {
            return { delivered: false, previewFile: this.writePreview(html) };
        }

        const to = this.config.get<string>('MAIL_TO') ?? 'parth6056@gmail.com';
        const info = await this.email.sendEmail(to, subject, html, true, {
            replyTo: dto.email,
            text,
            attachments: IMAGES.map((image) => ({
                filename: `${image}.png`,
                content: Buffer.from(this.dataUri(image).split(',')[1] ?? '', 'base64'),
                contentType: 'image/png',
                cid: image,
            })),
        });

        this.logger.log(`Enquiry from ${dto.email} sent to ${to} (${info.messageId})`);
        return { delivered: true, messageId: info.messageId };
    }

    private dataUri(image: string): string {
        return ASSETS[image] ?? ''; // empty: the alt text stands in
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
