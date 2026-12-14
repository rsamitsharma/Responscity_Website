import {
  Controller,
  Get,
  Headers,
  HttpCode,
  Logger,
  Post,
  ServiceUnavailableException,
} from '@nestjs/common';
import { VisitorsService } from './visitors.service';

// Search engines, link previews, speed tests and scripts load pages too; they are
// not visitors, so they get the total without adding to it.
const BOT =
  /bot|crawl|spider|slurp|preview|facebookexternalhit|headless|lighthouse|pagespeed|curl|wget|python|axios|node-fetch|postman/i;

export interface VisitorTotal {
  total: number;
}

@Controller('visitors')
export class VisitorsController {
  private readonly logger = new Logger(VisitorsController.name);

  constructor(private readonly visitors: VisitorsService) {}

  /** GET /api/visitors: the total, for showing on the site. */
  @Get()
  async count(): Promise<VisitorTotal> {
    return { total: await this.safely(() => this.visitors.total()) };
  }

  /** POST /api/visitors: counts one visit (the site sends it once a day per browser) and returns the new total. */
  @Post()
  @HttpCode(200)
  async visit(@Headers('user-agent') userAgent = ''): Promise<VisitorTotal> {
    const bot = !userAgent || BOT.test(userAgent);
    return {
      total: await this.safely(() =>
        bot ? this.visitors.total() : this.visitors.record(),
      ),
    };
  }

  private async safely(read: () => Promise<number>): Promise<number> {
    try {
      return await read();
    } catch (error) {
      this.logger.error(`Visitor count failed: ${(error as Error).message}`);
      throw new ServiceUnavailableException(
        'The visitor count is not available right now.',
      );
    }
  }
}
