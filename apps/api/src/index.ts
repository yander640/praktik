import Fastify from 'fastify';
import fastifyStatic from '@fastify/static';
import fastifyMultipart from '@fastify/multipart';
import { env } from './config/env.js';
import { connectDatabase } from './config/database.js';
import corsPlugin from './plugins/cors.js';
import jwtPlugin from './plugins/jwt.js';
import swaggerPlugin from './plugins/swagger.js';
import authRoutes from './routes/auth.js';
import productRoutes from './routes/products.js';
import categoryRoutes from './routes/categories.js';
import orderRoutes from './routes/orders.js';
import userRoutes from './routes/users.js';
import adminRoutes from './routes/admin.js';
import contactRoutes from './routes/contact.js';
import reviewRoutes from './routes/reviews.js';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const publicDir = path.join(__dirname, '..', 'public');

const fastify = Fastify({
  logger: true,
});

async function main(): Promise<void> {
  // Connect to database
  await connectDatabase();

  // Register plugins
  await fastify.register(corsPlugin);
  await fastify.register(jwtPlugin);
  await fastify.register(swaggerPlugin);
  await fastify.register(fastifyMultipart);
  
  // Serve static files (uploads)
  await fastify.register(fastifyStatic, {
    root: publicDir,
    prefix: '/uploads/',
  });

  // Health check
  fastify.get('/health', async () => {
    return { status: 'ok', timestamp: new Date().toISOString() };
  });

  // Register routes
  await fastify.register(authRoutes, { prefix: '/api/auth' });
  await fastify.register(productRoutes, { prefix: '/api/products' });
  await fastify.register(categoryRoutes, { prefix: '/api/categories' });
  await fastify.register(orderRoutes, { prefix: '/api/orders' });
  await fastify.register(userRoutes, { prefix: '/api/users' });
  await fastify.register(adminRoutes, { prefix: '/api/admin' });
  await fastify.register(contactRoutes, { prefix: '/api/contact' });
  await fastify.register(reviewRoutes, { prefix: '/api/reviews' });

  // Start server
  try {
    await fastify.listen({ port: env.PORT, host: env.HOST });
    console.log(`🚀 Server running at http://${env.HOST}:${env.PORT}`);
    console.log(`📚 Swagger docs at http://${env.HOST}:${env.PORT}/docs`);
  } catch (error) {
    fastify.log.error(error);
    process.exit(1);
  }
}

main();