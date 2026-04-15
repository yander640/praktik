import { FastifyInstance, FastifyRequest, FastifyReply } from 'fastify';
import { z } from 'zod';
import mongoose from 'mongoose';
import { Review } from '../models/Review.js';
import { Product } from '../models/Product.js';
import { authMiddleware } from '../middleware/auth.js';
import { requireRole } from '../middleware/role.js';

const createReviewSchema = z.object({
  productId: z.string(),
  rating: z.number().min(1).max(5),
  comment: z.string().min(10).max(1000),
});

const updateReviewSchema = z.object({
  rating: z.number().min(1).max(5).optional(),
  comment: z.string().min(10).max(1000).optional(),
  isApproved: z.boolean().optional(),
});

const filterSchema = z.object({
  page: z.coerce.number().positive().default(1),
  limit: z.coerce.number().positive().default(10),
  isApproved: z.coerce.boolean().optional(),
});

export default async function reviewRoutes(fastify: FastifyInstance): Promise<void> {
  // Get reviews for a product (public - only approved)
  fastify.get('/product/:productId', async (request: FastifyRequest, reply: FastifyReply) => {
    const { productId } = request.params as { productId: string };
    const query = filterSchema.parse(request.query);

    const filter: any = { productId: new mongoose.Types.ObjectId(productId) };
    if (query.isApproved !== undefined) {
      filter.isApproved = query.isApproved;
    } else {
      filter.isApproved = true; // По умолчанию только одобренные
    }

    const skip = (query.page - 1) * query.limit;

    const [reviews, total, stats] = await Promise.all([
      Review.find(filter)
        .populate('userId', 'name email')
        .skip(skip)
        .limit(query.limit)
        .sort({ createdAt: -1 }),
      Review.countDocuments(filter),
      Review.getStats(new mongoose.Types.ObjectId(productId)),
    ]);

    return reply.send({
      success: true,
      data: {
        items: reviews,
        total,
        page: query.page,
        limit: query.limit,
        totalPages: Math.ceil(total / query.limit),
        stats,
      },
    });
  });

  // Create review (authenticated users only)
  fastify.post('/', {
    preHandler: [authMiddleware],
  }, async (request: FastifyRequest, reply: FastifyReply) => {
    try {
      const body = createReviewSchema.parse(request.body);
      const user = (request as any).user;

      // Проверяем, существует ли товар
      const product = await Product.findById(body.productId);
      if (!product) {
        return reply.status(404).send({
          success: false,
          error: 'Product not found',
        });
      }

      // Проверяем, не оставлял ли пользователь уже отзыв на этот товар
      const existingReview = await Review.findOne({
        productId: body.productId,
        userId: user._id,
      });

      if (existingReview) {
        return reply.status(400).send({
          success: false,
          error: 'You have already reviewed this product',
        });
      }

      const review = new Review({
        productId: body.productId,
        userId: user._id,
        userName: user.name,
        rating: body.rating,
        comment: body.comment,
        isApproved: false, // Отзыв требует модерации
      });

      await review.save();

      return reply.status(201).send({
        success: true,
        data: review,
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

  // Update review (user can update their own, admin can update any)
  fastify.put('/:id', {
    preHandler: [authMiddleware],
  }, async (request: FastifyRequest, reply: FastifyReply) => {
    const { id } = request.params as { id: string };
    const user = (request as any).user;

    try {
      const review = await Review.findById(id);

      if (!review) {
        return reply.status(404).send({
          success: false,
          error: 'Review not found',
        });
      }

      // Проверяем права: только владелец или админ
      if (user.role !== 'admin' && review.userId.toString() !== user._id) {
        return reply.status(403).send({
          success: false,
          error: 'Not authorized to update this review',
        });
      }

      // Если пользователь (не админ), может менять только rating и comment
      // Админ может менять всё, включая isApproved
      const body = updateReviewSchema.parse(request.body);

      if (user.role !== 'admin') {
        const { isApproved, ...rest } = body;
        Object.assign(review, rest);
      } else {
        Object.assign(review, body);
      }

      await review.save();

      return reply.send({
        success: true,
        data: review,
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

  // Delete review (user can delete their own, admin can delete any)
  fastify.delete('/:id', {
    preHandler: [authMiddleware],
  }, async (request: FastifyRequest, reply: FastifyReply) => {
    const { id } = request.params as { id: string };
    const user = (request as any).user;

    const review = await Review.findById(id);

    if (!review) {
      return reply.status(404).send({
        success: false,
        error: 'Review not found',
      });
    }

    // Проверяем права: только владелец или админ
    if (user.role !== 'admin' && review.userId.toString() !== user._id) {
      return reply.status(403).send({
        success: false,
        error: 'Not authorized to delete this review',
      });
    }

    await Review.findByIdAndDelete(id);

    return reply.send({
      success: true,
      data: { message: 'Review deleted' },
    });
  });

  // Get all reviews (admin only) - for moderation
  fastify.get('/', {
    preHandler: [authMiddleware, requireRole('admin')],
  }, async (request: FastifyRequest, reply: FastifyReply) => {
    const query = filterSchema.parse(request.query);

    const filter: any = {};
    if (query.isApproved !== undefined) {
      filter.isApproved = query.isApproved;
    }

    const skip = (query.page - 1) * query.limit;

    const [reviews, total] = await Promise.all([
      Review.find(filter)
        .populate('userId', 'name email')
        .populate('productId', 'name')
        .skip(skip)
        .limit(query.limit)
        .sort({ createdAt: -1 }),
      Review.countDocuments(filter),
    ]);

    return reply.send({
      success: true,
      data: {
        items: reviews,
        total,
        page: query.page,
        limit: query.limit,
        totalPages: Math.ceil(total / query.limit),
      },
    });
  });
}