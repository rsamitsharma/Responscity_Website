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

  // The Angular dev server is a different origin, so the browser preflights.
  app.enableCors({
    origin: (process.env.CORS_ORIGIN ?? 'http://localhost:4200').split(','),
  });

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, // drop properties the DTO does not declare
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  //CORS
  const corsOptions: CorsOptions = {
    origin: '*', // Replace with the actual origin(s) of your frontend app
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
    credentials: true,
  };
  app.enableCors(corsOptions);

  await app.listen(port);

  Logger.log(`🚀 Application is running on: http://localhost:${port}`);
  Logger.log(`💻 Environment: ${PLAT_FORM}`);
  Logger.log(`🛢️ Database: ${DB_CONFIG.DATABASE_CONFIG.database}`);

}
bootstrap();
