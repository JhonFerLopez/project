import { NestFactory } from '@nestjs/core';
import { Logger, ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module';

async function bootstrap() {  
  const app = await NestFactory.create(AppModule);
  app.setGlobalPrefix('api/v1');
  app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }));

  const allowedOrigins = ['http://localhost:3000', 'http://localhost:4200'];
  app.enableCors({
    origin: allowedOrigins,
    methods: ['GET','HEAD','PUT','PATCH','POST','DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization', 'Content-Length', 'X-Requested-With'],
    credentials: true,
  });

  const port = process.env.PORT ?? 3000;

  await app.listen(port);
  Logger.log(`Server running on port ${port}`);
  Logger.log(`Application is running http://localhost:${port}/api/v1`);
}
bootstrap();
