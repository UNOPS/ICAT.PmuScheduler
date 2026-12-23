import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { installFatalErrorLogging } from './shared/fatal-error';
import 'dotenv/config'

async function bootstrap() {
  installFatalErrorLogging();
  const app = await NestFactory.create(AppModule);
  await app.listen(parseInt(process.env.PORT) || 8084);
}
bootstrap();
