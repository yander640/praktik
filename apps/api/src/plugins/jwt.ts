import fp from 'fastify-plugin';
import jwt from '@fastify/jwt';
import { FastifyInstance } from 'fastify';
import { env } from '../config/env.js';

async function jwtPlugin(fastify: FastifyInstance): Promise<void> {
  await fastify.register(jwt, {
    secret: env.JWT_SECRET,
    sign: {
      expiresIn: env.JWT_EXPIRES_IN,
    },
  });
}

export default fp(jwtPlugin);