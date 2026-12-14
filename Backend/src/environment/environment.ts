import * as dotenv from 'dotenv';
dotenv.config({ quiet: true });

// Every value comes from Backend/.env, which git ignores, so no password ends up
// in the repository. The keys are listed (empty) in .env.example.

interface IDatabaseConfigAttributes {
  username?: string;
  password?: string;
  database?: string;
  host?: string;
  port?: number;
}

interface Environment {
  PORT: number;
  DATABASE_CONFIG: IDatabaseConfigAttributes;
  EMAIL_USER: string;
  EMAIL_PASS: string;
}

interface EnvMode {
  mode: 'dev' | 'prod';
}

// PLATFORM=prod in .env on the live server; anything else is dev.
const PLAT_FORM: string = process.env.PLATFORM ?? 'dev';

const MODE: EnvMode = {
  mode: PLAT_FORM === 'prod' ? 'prod' : 'dev',
};

const DB_CONFIG: Environment = {
  PORT: Number(process.env.PORT ?? 3000),
  DATABASE_CONFIG: {
    username: process.env.DB_USERNAME,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT ?? 5432),
  },
  EMAIL_USER: process.env.EMAIL_USER ?? '',
  EMAIL_PASS: process.env.EMAIL_PASS ?? '',
};

export { DB_CONFIG, MODE, PLAT_FORM };
