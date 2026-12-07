import { Module } from '@nestjs/common';
import { EmailService } from '../services/email.service';
import { TemplateService } from '../services/template.service';
import { ContactController } from './contact.controller';
import { ContactService } from './contact.service';

@Module({
  controllers: [ContactController],
  providers: [ContactService, EmailService, TemplateService],
})
export class ContactModule {}
