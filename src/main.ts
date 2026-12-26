import 'dotenv/config';
import 'reflect-metadata';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { PORT } from './config';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.getHttpAdapter().getInstance().disable('x-powered-by');
  await app.listen(PORT);
  console.log(`nestjs-jsonplaceholder listening on http://localhost:${PORT}`);
}

void bootstrap();
