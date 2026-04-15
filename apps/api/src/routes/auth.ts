import { FastifyInstance, FastifyRequest, FastifyReply } from 'fastify';
import { z } from 'zod';
import { User } from '../models/User.js';
import { authMiddleware } from '../middleware/auth.js';

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});

const registerSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
  name: z.string().min(2),
});

export default async function authRoutes(fastify: FastifyInstance): Promise<void> {
  // Register
  fastify.post('/register', async (request: FastifyRequest, reply: FastifyReply) => {
    try {
      const body = registerSchema.parse(request.body);
      
      const existingUser = await User.findOne({ email: body.email });
      if (existingUser) {
        return reply.status(400).send({
          success: false,
          error: 'User already exists',
        });
      }

      const user = new User({
        email: body.email,
        password: body.password,
        name: body.name,
        role: 'customer',
      });

      await user.save();

      const token = fastify.jwt.sign({
        userId: user._id,
        email: user.email,
        role: user.role,
      });

      return reply.status(201).send({
        success: true,
        data: {
          user: user.toJSON(),
          token,
        },
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return reply.status(400).send({
          success: false,
          error: 'Validation error',
          details: error.errors,
        });
      }
      throw error;
    }
  });

  // Login
  fastify.post('/login', async (request: FastifyRequest, reply: FastifyReply) => {
    try {
      const body = loginSchema.parse(request.body);
      
      const user = await User.findOne({ email: body.email });
      if (!user) {
        return reply.status(401).send({
          success: false,
          error: 'Invalid credentials',
        });
      }

      const isValidPassword = await user.comparePassword(body.password);
      if (!isValidPassword) {
        return reply.status(401).send({
          success: false,
          error: 'Invalid credentials',
        });
      }

      const token = fastify.jwt.sign({
        userId: user._id,
        email: user.email,
        role: user.role,
      });

      return reply.send({
        success: true,
        data: {
          user: user.toJSON(),
          token,
        },
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return reply.status(400).send({
          success: false,
          error: 'Validation error',
          details: error.errors,
        });
      }
      throw error;
    }
  });

  // Get current user
  fastify.get('/me', {
    preHandler: [authMiddleware],
  }, async (request: FastifyRequest, reply: FastifyReply) => {
    const user = await User.findById((request.user as any).userId);
    if (!user) {
      return reply.status(404).send({
        success: false,
        error: 'User not found',
      });
    }

    return reply.send({
      success: true,
      data: user.toJSON(),
    });
  });
}