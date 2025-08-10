import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  // Create a new NestJS application instance
  const app = await NestFactory.create(AppModule);

  // Enable Cross-Origin Resource Sharing (CORS).
  // This allows your frontend at localhost:3001 to make requests
  // to your backend at localhost:3000.
  app.enableCors();

  // Start the application, listening for requests on port 3000
  await app.listen(3000);
}

// Call the bootstrap function to start the application
bootstrap();