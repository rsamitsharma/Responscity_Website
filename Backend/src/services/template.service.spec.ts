import { TemplateService } from './template.service';

const enquiry = {
    subject: 'New project enquiry',
    name: 'Priya <script>alert(1)</script>',
    firstName: 'Priya',
    email: 'priya@example.com',
    phone: '+91 98765 43210',
    project: 'Smart City Solution',
    message: 'First line\nSecond <b>line</b>',
    receivedAt: '12 Dec 2026, 10:46 am',
    logoSrc: 'cid:responscity-logo',
    socials: [
        { label: 'LinkedIn', url: 'https://www.linkedin.com/company/responscitysystems/', src: 'cid:social-linkedin' },
        { label: 'X', url: 'https://x.com/responscity', src: 'cid:social-x' },
    ],
};

describe('TemplateService', () => {
    const templates = new TemplateService();

    it('escapes what was typed into the form and keeps the message line breaks', () => {
        const html = templates.render('contact-request', enquiry);

        expect(html).not.toContain('<script>');
        expect(html).toContain('Priya &lt;script&gt;');
        expect(html).toContain('First line<br>Second &lt;b&gt;line&lt;/b&gt;');
        expect(html).toContain('href="tel:+919876543210"');
        expect(html).toContain('src="cid:responscity-logo"');
        expect(html).toContain('href="https://x.com/responscity"');
        expect(html).toContain('src="cid:social-linkedin" width="34" height="34" alt="LinkedIn"');
    });

    it('leaves out the message when there is none', () => {
        const html = templates.render('contact-request', { ...enquiry, message: undefined });

        expect(html).not.toContain('<!-- Their message -->');
    });

    it('has no NDA notice or "sent automatically" line', () => {
        const html = templates.render('contact-request', enquiry);
        const text = templates.render('contact-request.text', enquiry);

        for (const part of [html, text]) {
            expect(part).not.toMatch(/NDA|non-disclosure/i);
            expect(part).not.toContain('Sent automatically');
        }
    });

    it('renders a readable plain-text part', () => {
        const text = templates.render('contact-request.text', enquiry);

        expect(text).toContain('Phone:    +91 98765 43210');
        expect(text).toContain('LinkedIn: https://www.linkedin.com/company/responscitysystems/');
        expect(text).toContain('Second <b>line</b>'); // plain text, not HTML: nothing to escape
    });
});
