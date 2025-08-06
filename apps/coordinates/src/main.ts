import { NestFactory } from '@nestjs/core';
import { CoordinatesModule } from './coordinates.module';

async function bootstrap() {
  const app = await NestFactory.create(CoordinatesModule);
  await app.listen(process.env.port ?? 3001);
}
bootstrap();
