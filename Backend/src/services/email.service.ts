import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as nodemailer from 'nodemailer';
import { promises as dns } from 'dns';
import Mail from 'nodemailer/lib/mailer';

const HOST_CACHE_MS = 5 * 60 * 1000;

@Injectable()
export class EmailService {
    private readonly logger = new Logger(EmailService.name);
    private transporter: nodemailer.Transporter | null = null;
    private transporterHost: string | null = null;
    private resolvedAt = 0;

    constructor(private readonly config: ConfigService) {}

    /** smtp.office365.com unless SMTP_HOST says otherwise. */
    private get smtpHost(): string {
        return this.config.get<string>('SMTP_HOST') ?? 'smtp.office365.com';
    }

    /** 465 for SSL, 587 for TLS. */
    private get smtpPort(): number {
        return Number(this.config.get('SMTP_PORT') ?? 587);
    }

    /** True when the mailbox credentials are present; otherwise sends are skipped. */
    get isConfigured(): boolean {
        return Boolean(this.config.get('EMAIL_USER') && this.config.get('EMAIL_PASS'));
    }

    /**
     * Builds the transport against an IPv4 address rather than the hostname.
     *
     * nodemailer resolves both A and AAAA records and then picks one at random
     * (lib/shared/index.js -> formatDNSValue). On a server with an IPv6 interface but no IPv6
     * route that surfaces as intermittent `connect ENETUNREACH <ipv6>:587`. Passing an IP
     * literal makes nodemailer skip its own DNS entirely, and `servername` keeps SNI and
     * certificate validation pointed at the real hostname.
     */
    private async getTransporter(): Promise<nodemailer.Transporter> {
        if (this.transporter && Date.now() - this.resolvedAt < HOST_CACHE_MS) {
            return this.transporter;
        }

        const smtpHost = this.smtpHost;
        let host = smtpHost;
        try {
            // lookup() rather than resolve4(): it honours /etc/hosts and nsswitch like a normal connect.
            const { address } = await dns.lookup(smtpHost, { family: 4 });
            if (address) {
                host = address;
            }
        } catch (error) {
            this.logger.warn(
                `Could not resolve ${smtpHost} over IPv4, falling back to the hostname: ${String(error)}`,
            );
        }

        if (!this.transporter || this.transporterHost !== host) {
            this.transporter?.close();
            this.transporter = nodemailer.createTransport({
                host,
                tls: { servername: smtpHost },
                port: this.smtpPort,
                secure: this.config.get('SMTP_SECURE') === 'true', // false for STARTTLS on 587
                auth: {
                    user: this.config.get<string>('EMAIL_USER'), // mailbox address, from .env
                    pass: this.config.get<string>('EMAIL_PASS'), // app password, from .env
                },
                // Office365 can stall on any of these steps; without timeouts the send hangs for minutes.
                connectionTimeout: 10_000,
                greetingTimeout: 10_000,
                socketTimeout: 20_000,
            });
            this.transporterHost = host;
            this.logger.log(`SMTP transport pointed at ${host} (${smtpHost})`);
        }

        this.resolvedAt = Date.now();
        return this.transporter;
    }

    // Send email method
    async sendEmail(
        to: string,
        subject: string,
        text: string,
        isHtml: boolean = false,
        otherOptions: Mail.Options = {},
    ) {
        try {
            // Office365 basic auth can only send as the authenticated mailbox, so EMAIL_USER is the
            // right fallback. `||` rather than `??`: .env leaves SMTP_FROM= blank, and a blank
            // value must fall through too, or the mail goes out with no From header at all.
            const sender =
                this.config.get<string>('SMTP_FROM') ||
                this.config.get<string>('SMTP_USER') ||
                this.config.get<string>('EMAIL_USER');

            let mailOptions: Mail.Options = {
                // A bare address gets a display name for the inbox; a full "Name <address>" is kept.
                from:
                    sender && !sender.includes('<')
                        ? { name: 'Responscity Website', address: sender }
                        : sender,
                to, // recipient
                subject, // email subject
            };

            // If the content is HTML, set the 'html' property, otherwise, use 'text'
            if (isHtml) {
                mailOptions.html = text; // HTML email content
            } else {
                mailOptions.text = text; // Plain text email content
            }

            if (otherOptions) {
                mailOptions = { ...mailOptions, ...otherOptions };
            }

            const transporter = await this.getTransporter();
            const info = await transporter.sendMail(mailOptions);

            return info;
        } catch (error) {
            // Re-resolve on the next send so a rotated or unreachable SMTP address heals itself.
            this.resolvedAt = 0;
            this.logger.error(`Error sending email: ${String(error)}`);
            throw error;
        }
    }
}
