import { Body, Controller, Get, Header, HttpCode, Param, Post, Res } from '@nestjs/common';
import type { Response } from 'express';
import { CaptchaService } from './captcha.service';
import { ContactService } from './contact.service';
import { ContactRequestDto } from './dto/contact-request.dto';

@Controller('contact')
export class ContactController {
    constructor(
        private readonly contact: ContactService,
        private readonly captcha: CaptchaService,
    ) {}

    /** GET /api/contact/captcha — issue a new addition CAPTCHA (e.g. "12 + 7 = ?") as an SVG image. */
    @Get('captcha')
    @Header('Cache-Control', 'no-store')
    getCaptcha() {
        return this.captcha.create();
    }

    /** GET /api/contact/captcha/:id/audio — speak the CAPTCHA question as WAV audio. */
    @Get('captcha/:id/audio')
    @Header('Cache-Control', 'no-store')
    async getCaptchaAudio(@Param('id') id: string, @Res() res: Response) {
        const wav = await this.captcha.generateAudio(id);
        res.setHeader('Content-Type', 'audio/wav');
        res.send(wav);
    }

    /** POST /api/contact — the "Got a project — Let's talk" form. */
    @Post()
    @HttpCode(200)
    async submit(@Body() dto: ContactRequestDto) {
        this.captcha.verify(dto.captchaId, dto.captchaAnswer);
        const result = await this.contact.submit(dto);

        return {
            ok: true,
            message: 'Thanks — we have your request and will be in touch shortly.',
            ...result,
        };
    }
}
