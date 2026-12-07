import { Body, Controller, HttpCode, Post } from '@nestjs/common';
import { ContactService } from './contact.service';
import { ContactRequestDto } from './dto/contact-request.dto';

@Controller('contact')
export class ContactController {
    constructor(private readonly contact: ContactService) {}

    /** POST /api/contact — the "Got a project — Let's talk" form. */
    @Post()
    @HttpCode(200)
    async submit(@Body() dto: ContactRequestDto) {
        const result = await this.contact.submit(dto);

        return {
            ok: true,
            message: 'Thanks — we have your request and will be in touch shortly.',
            ...result,
        };
    }
}
