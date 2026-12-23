import { Module } from '@nestjs/common';
import { EmailService } from '../services/email.service';
import { TemplateService } from '../services/template.service';
import { CaptchaService } from './captcha.service';
import { ContactController } from './contact.controller';
import { ContactService } from './contact.service';

@Module({
  controllers: [ContactController],
  providers: [ContactService, CaptchaService, EmailService, TemplateService],
})
export class ContactModule {}
