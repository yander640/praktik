import { FastifyInstance, FastifyRequest, FastifyReply } from 'fastify';
import { z } from 'zod';
import { User } from '../models/User.js';
import { authMiddleware } from '../middleware/auth.js';
import { requireRole } from '../middleware/role.js';
import path from 'path';
import fs from 'fs/promises';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const uploadsDir = path.join(__dirname, '..', '..', 'public', 'uploads', 'avatars');

const updateRoleSchema = z.object({
  role: z.enum(['admin', 'customer']),
});

const updateProfileSchema = z.object({
  name: z.string().min(2).optional(),
  phone: z.string().optional(),
});

export default async function userRoutes(fastify: FastifyInstance): Promise<void> {
  // Обеспечиваем существование директории uploads
  try {
    await fs.mkdir(uploadsDir, { recursive: true });
  } catch (err) {
    // ignore
  }

  // Update own profile (authenticated user)
  fastify.put('/me', {
    preHandler: [authMiddleware],
  }, async (request: FastifyRequest, reply: FastifyReply) => {
    try {
      const userId = (request.user as any).userId;
      const body = updateProfileSchema.parse(request.body);

      const user = await User.findByIdAndUpdate(
        userId,
        { ...body },
        { new: true }
      ).select('-password');

      if (!user) {
        return reply.status(404).send({
          success: false,
          error: 'User not found',
        });
      }

      return reply.send({
        success: true,
        data: user,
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

  // Upload avatar (authenticated user)
  fastify.post('/me/avatar', {
    preHandler: [authMiddleware],
  }, async (request: FastifyRequest, reply: FastifyReply) => {
    const userId = (request.user as any).userId;

    if (!(request as any).isMultipart()) {
      return reply.status(400).send({
        success: false,
        error: 'Request must be multipart/form-data',
      });
    }

    const parts = (request as any).parts();
    for await (const part of parts) {
      if (part.type === 'file' && part.fieldname === 'avatar') {
        const timestamp = Date.now();
        const ext = path.extname(part.filename);
        const fileName = `${userId}-${timestamp}${ext}`;
        const filePath = path.join(uploadsDir, fileName);

        const fileBuffer = await part.toBuffer();
        await fs.writeFile(filePath, fileBuffer);

        const avatarUrl = `/uploads/avatars/${fileName}`;

        await User.findByIdAndUpdate(userId, { avatarUrl });

        return reply.send({
          success: true,
          data: { avatarUrl },
        });
      }
    }

    return reply.status(400).send({
      success: false,
      error: 'No avatar file provided',
    });
  });

  // Get all users (admin only)
  fastify.get('/', {
    preHandler: [authMiddleware, requireRole('admin')],
  }, async (request: FastifyRequest, reply: FastifyReply) => {
    const users = await User.find().select('-password').sort({ createdAt: -1 });

    return reply.send({
      success: true,
      data: users,
    });
  });

  // Get user by ID (admin only)
  fastify.get('/:id', {
    preHandler: [authMiddleware, requireRole('admin')],
  }, async (request: FastifyRequest, reply: FastifyReply) => {
    const { id } = request.params as { id: string };
    
    const user = await User.findById(id).select('-password');
    
    if (!user) {
      return reply.status(404).send({
        success: false,
        error: 'User not found',
      });
    }

    return reply.send({
      success: true,
      data: user,
    });
  });

  // Update user role (admin only)
  fastify.put('/:id/role', {
    preHandler: [authMiddleware, requireRole('admin')],
  }, async (request: FastifyRequest, reply: FastifyReply) => {
    try {
      const { id } = request.params as { id: string };
      const body = updateRoleSchema.parse(request.body);
      
      const user = await User.findByIdAndUpdate(
        id,
        { role: body.role },
        { new: true }
      ).select('-password');
      
      if (!user) {
        return reply.status(404).send({
          success: false,
          error: 'User not found',
        });
      }

      return reply.send({
        success: true,
        data: user,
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
}