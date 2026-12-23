import { Test, TestingModule } from '@nestjs/testing';
import { ConfigService } from '@nestjs/config';
import Mail from 'nodemailer/lib/mailer';
import { EmailService } from '../services/email.service';
import { TemplateService } from '../services/template.service';
import { ContactService } from './contact.service';
import { ContactRequestDto } from './dto/contact-request.dto';

const enquiry = (over: Partial<ContactRequestDto> = {}): ContactRequestDto => ({
    name: 'Parth Sanghavi',
    email: 'someone.random@gmail.com',
    phone: '+91 99253 22426',
    project: 'Disaster Management',
    captchaId: 'test-id',
    captchaAnswer: '19',
    ...over,
});

describe('ContactService', () => {
    let service: ContactService;
    let sendEmail: jest.Mock;
    let env: Record<string, string | undefined>;

    beforeEach(async () => {
        sendEmail = jest.fn().mockResolvedValue({ messageId: '<test@responscity>' });
        env = {}; // no .env, i.e. how the app runs today

        const module: TestingModule = await Test.createTestingModule({
            providers: [
                ContactService,
                { provide: EmailService, useValue: { isConfigured: true, sendEmail } },
                { provide: TemplateService, useValue: { render: () => '<html>mail</html>' } },
                { provide: ConfigService, useValue: { get: (key: string) => env[key] } },
            ],
        }).compile();

        service = module.get(ContactService);
    });

    it('delivers every enquiry to the company inbox', async () => {
        await service.submit(enquiry());
        await service.submit(enquiry({ email: 'else@yahoo.com', name: 'Someone Else' }));

        expect(sendEmail).toHaveBeenCalledTimes(2);
        for (const call of sendEmail.mock.calls) {
            expect(call[0]).toBe('hello@responscity.com');
        }
    });

    it('replies to the person who submitted the form, not the inbox', async () => {
        await service.submit(enquiry({ email: 'someone.random@gmail.com' }));

        const [to, subject, html, isHtml, options] = sendEmail.mock.calls[0];
        expect(to).toBe('hello@responscity.com');
        expect(options).toMatchObject({ replyTo: 'someone.random@gmail.com' });
        expect(isHtml).toBe(true);
        expect(html).toContain('<html>');
        expect(subject).toContain('Disaster Management');
    });

    it('sends a plain-text part and the logo and social icons as inline images', async () => {
        await service.submit(enquiry());

        const options = (sendEmail.mock.calls[0] as unknown[])[4] as Mail.Options;
        expect(typeof options.text).toBe('string');
        expect(options.attachments?.map((a) => a.cid)).toEqual([
            'responscity-logo',
            'social-linkedin',
            'social-facebook',
            'social-youtube',
            'social-x',
        ]);
        for (const attachment of options.attachments ?? []) {
            expect(attachment.contentType).toBe('image/png');
            expect(Buffer.isBuffer(attachment.content)).toBe(true);
            expect((attachment.content as Buffer).length).toBeGreaterThan(0);
        }
    });

    it('lets a staging deploy divert the mail with MAIL_TO', async () => {
        env['MAIL_TO'] = 'staging@example.com';

        await service.submit(enquiry());

        expect(sendEmail.mock.calls[0][0]).toBe('staging@example.com');
    });
});
