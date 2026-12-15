import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { json, urlencoded } from 'express';
import { CorsOptions } from '@nestjs/common/interfaces/external/cors-options.interface';
import { DB_CONFIG, MODE, PLAT_FORM } from './environment/environment';
import { Logger } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Everything lives under /api so the Angular app can later be served from the
  // same origin without the routes colliding.
  app.setGlobalPrefix('api');
  const port = DB_CONFIG.PORT;

  app.use(json({ limit: '50mb' }));
  app.use(urlencoded({ extended: true, limit: '50mb' }));

  // CORS: which websites may call this API from the browser. CORS_ORIGIN in .env
  // lists them, comma-separated (local: http://localhost:4200; live:
  // https://responscity.com,https://www.responscity.com). Unset: any website.
  // One enableCors only: with two, the first answers every preflight (POST with
  // JSON) and the second is never used.
  const origins = (process.env.CORS_ORIGIN ?? '')
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean);
  const corsOptions: CorsOptions = {
    origin: origins.length ? origins : '*',
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
  };
  app.enableCors(corsOptions);

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, // drop properties the DTO does not declare
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  await app.listen(port);

  Logger.log(`🚀 Application is running on: http://localhost:${port}`);
  Logger.log(`💻 Environment: ${PLAT_FORM}`);
  Logger.log(`🛢️ Database: ${DB_CONFIG.DATABASE_CONFIG.database}`);

}
bootstrap();
