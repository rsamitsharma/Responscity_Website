import { Sequelize } from 'sequelize-typescript';
import { SEQUELIZE_CONFIG, TABLE_MAIN } from './database.config';
import { Logger } from '@nestjs/common';
import { DB_CONFIG } from '../environment/environment';

export let sequelize: Sequelize;

//pg sql
export const databaseProviders = [
  {
    provide: 'SEQUELIZE',
    useFactory: async () => {
      const { DATABASE_CONFIG } = DB_CONFIG;
      sequelize = new Sequelize({
        dialect: 'postgres',
        port: DATABASE_CONFIG.port,
        host: DATABASE_CONFIG.host,
        username: DATABASE_CONFIG.username,
        password: DATABASE_CONFIG.password,
        database: DATABASE_CONFIG.database,
        logging: SEQUELIZE_CONFIG.MAIN_CONFIG.logging,

        //Optional SSL (only if using cloud hosting like Supabase/AWS RDS)
        dialectOptions: {
          ssl: {
            require: true,
            rejectUnauthorized: false,
          },
        },
      });

      await sequelize
        .authenticate()
        .then(() => {
          Logger.log('PostgreSQL connection established successfully.');
        })
        .catch((error: any) => {
          Logger.error('Unable to connect to PostgreSQL: ', error);
          Logger.error(error.message);
        });

      sequelize.addModels([...TABLE_MAIN]);

      if (!SEQUELIZE_CONFIG.MAIN_CONFIG.alter) {
      }

      if (SEQUELIZE_CONFIG.MAIN_CONFIG.alter) {
        await sequelize.sync(SEQUELIZE_CONFIG.MAIN_CONFIG);
      }

      return sequelize;
    },
  },
];

//test
