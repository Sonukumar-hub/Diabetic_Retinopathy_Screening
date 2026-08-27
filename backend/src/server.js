import app from './app.js';
import { connectDB } from './config/db.js';
import { ENV } from './config/env.js';

async function bootstrap() {
  await connectDB();
  app.listen(ENV.PORT, () => {
    console.log(`[Server] Express running at http://localhost:${ENV.PORT}`);
  });
}

bootstrap();