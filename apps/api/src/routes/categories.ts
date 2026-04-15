import { FastifyInstance, FastifyRequest, FastifyReply } from 'fastify';
import { z } from 'zod';
import { categories } from '../data/products.js';
import { authMiddleware } from '../middleware/auth.js';
import { requireRole } from '../middleware/role.js';

const createCategorySchema = z.object({
  name: z.string().min(2),
  description: z.string().optional(),
  image: z.string().optional(),
});

const updateCategorySchema = createCategorySchema.partial();

export default async function categoryRoutes(fastify: FastifyInstance): Promise<void> {
  // Get all categories
  fastify.get('/', async (request: FastifyRequest, reply: FastifyReply) => {
    return reply.send({
      success: true,
      data: categories,
    });
  });

  // Get category by slug
  fastify.get('/:slug', async (request: FastifyRequest, reply: FastifyReply) => {
    const { slug } = request.params as { slug: string };

    const category = categories.find(c => c.slug === slug);

    if (!category) {
      return reply.status(404).send({
        success: false,
        error: 'Category not found',
      });
    }

    return reply.send({
      success: true,
      data: category,
    });
  });

  // Create category (admin only)
  fastify.post('/', {
    preHandler: [authMiddleware, requireRole('admin')],
  }, async (request: FastifyRequest, reply: FastifyReply) => {
    try {
      const body = createCategorySchema.parse(request.body);

      const existingCategory = categories.find(c => c.name === body.name);
      if (existingCategory) {
        return reply.status(400).send({
          success: false,
          error: 'Category already exists',
        });
      }

      const newCategory = {
        _id: `cat_${Date.now()}`,
        name: body.name,
        slug: body.name.toLowerCase().replace(/\s+/g, '').replace(/[^\wа-яё-]/gi, ''),
        description: body.description || '',
        image: body.image || '',
      };

      categories.push(newCategory);

      return reply.status(201).send({
        success: true,
        data: newCategory,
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

  // Update category (admin only)
  fastify.put('/:id', {
    preHandler: [authMiddleware, requireRole('admin')],
  }, async (request: FastifyRequest, reply: FastifyReply) => {
    try {
      const { id } = request.params as { id: string };
      const body = updateCategorySchema.parse(request.body);

      const index = categories.findIndex(c => c._id === id);
      if (index === -1) {
        return reply.status(404).send({
          success: false,
          error: 'Category not found',
        });
      }

      categories[index] = {
        ...categories[index],
        ...body,
      };

      return reply.send({
        success: true,
        data: categories[index],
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

  // Delete category (admin only)
  fastify.delete('/:id', {
    preHandler: [authMiddleware, requireRole('admin')],
  }, async (request: FastifyRequest, reply: FastifyReply) => {
    const { id } = request.params as { id: string };

    const index = categories.findIndex(c => c._id === id);
    if (index === -1) {
      return reply.status(404).send({
        success: false,
        error: 'Category not found',
      });
    }

    categories.splice(index, 1);

    return reply.send({
      success: true,
      data: { message: 'Category deleted' },
    });
  });
}
