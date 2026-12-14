import { WebsiteVisitTable } from "./tables/website-visit.model";

// Every model the app uses; database.providers.ts registers them on connect.
export const TABLE_MAIN = [ WebsiteVisitTable];

export const SEQUELIZE_CONFIG = {
  MAIN_CONFIG: {
    logging: true,
    alter: false,
  },
};
