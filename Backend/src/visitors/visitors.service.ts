import { Injectable, Logger, OnModuleInit } from '@nestjs/common';
import { WebsiteVisitTable } from 'src/database/tables/website-visit.model';

/** The number the public counter starts from; real visits are added on top. */
const STARTING_COUNT = 3452;

/** Today's date in India, as YYYY-MM-DD. */
const today = () =>
  new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata' }).format(
    new Date(),
  );

@Injectable()
export class VisitorsService implements OnModuleInit {
  private readonly logger = new Logger(VisitorsService.name);

  async onModuleInit(): Promise<void> {
    try {
      await WebsiteVisitTable.sync();
    } catch (error) {
      this.logger.error(
        `${WebsiteVisitTable.tableName} not ready: ${(error as Error).message}`,
      );
    }
  }

  async record(): Promise<number> {
    const visit_date = today();
    const [day] = await WebsiteVisitTable.findOrCreate({
      where: { visit_date },
      defaults: { visit_date, visits: 0 },
    });
    // UPDATE ... SET visits = visits + 1: safe when two visits arrive at once.
    await day.increment('visits');
    return this.total();
  }

  /** STARTING_COUNT plus all visits recorded so far (soft-deleted days excluded). */
  async total(): Promise<number> {
    const recorded = Number((await WebsiteVisitTable.sum('visits')) ?? 0);
    return STARTING_COUNT + recorded;
  }
}
