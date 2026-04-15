import { FastifyInstance, FastifyRequest, FastifyReply } from "fastify";
import { z } from "zod";
import { Order } from "../models/Order.js";
import { authMiddleware } from "../middleware/auth.js";
import { requireRole } from "../middleware/role.js";

const addressSchema = z.object({
  street: z.string().min(5),
  city: z.string().min(2),
  zipCode: z.string().min(5),
  country: z.string().min(2),
});

const createOrderSchema = z.object({
  items: z
    .array(
      z.object({
        productId: z.string(),
        name: z.string(),
        price: z.number().positive(),
        quantity: z.number().positive(),
      }),
    )
    .min(1),
  shippingAddress: addressSchema,
  paymentMethod: z.string().min(2),
});

const updateStatusSchema = z.object({
  status: z.enum([
    "pending",
    "processing",
    "shipped",
    "delivered",
    "cancelled",
  ]),
});

export default async function orderRoutes(
  fastify: FastifyInstance,
): Promise<void> {
  // Get user orders
  fastify.get(
    "/",
    {
      preHandler: [authMiddleware],
    },
    async (request: FastifyRequest, reply: FastifyReply) => {

      const orders = await Order.find().sort({ createdAt: -1 });

      return reply.send({
        success: true,
        data: orders,
      });
    },
  );

  // Get order by ID
  fastify.get(
    "/:id",
    {
      preHandler: [authMiddleware],
    },
    async (request: FastifyRequest, reply: FastifyReply) => {
      const { id } = request.params as { id: string };
      const userId = (request.user as any).userId;

      const order = await Order.findOne({ _id: id, userId });

      if (!order) {
        return reply.status(404).send({
          success: false,
          error: "Order not found",
        });
      }

      return reply.send({
        success: true,
        data: order,
      });
    },
  );

  // Create order
  fastify.post(
    "/",
    {
      preHandler: [authMiddleware],
    },
    async (request: FastifyRequest, reply: FastifyReply) => {
      try {
        const userId = (request.user as any).userId;
        const body = createOrderSchema.parse(request.body);

        const totalAmount = body.items.reduce(
          (sum, item) => sum + item.price * item.quantity,
          0,
        );

        const order = new Order({
          userId,
          items: body.items,
          totalAmount,
          shippingAddress: body.shippingAddress,
          paymentMethod: body.paymentMethod,
          status: "pending",
        });

        await order.save();

        return reply.status(201).send({
          success: true,
          data: order,
        });
      } catch (error) {
        if (error instanceof z.ZodError) {
          return reply.status(400).send({
            success: false,
            error: "Validation error",
            details: error.errors,
          });
        }
        throw error;
      }
    },
  );

  // Update order status (admin only)
  fastify.put(
    "/:id/status",
    {
      preHandler: [authMiddleware, requireRole("admin")],
    },
    async (request: FastifyRequest, reply: FastifyReply) => {
      try {
        const { id } = request.params as { id: string };
        const body = updateStatusSchema.parse(request.body);

        const order = await Order.findByIdAndUpdate(
          id,
          { status: body.status },
          { new: true },
        );

        if (!order) {
          return reply.status(404).send({
            success: false,
            error: "Order not found",
          });
        }

        return reply.send({
          success: true,
          data: order,
        });
      } catch (error) {
        if (error instanceof z.ZodError) {
          return reply.status(400).send({
            success: false,
            error: "Validation error",
            details: error.errors,
          });
        }
        throw error;
      }
    },
  );

  // Delete order (admin only) - soft delete
  fastify.delete(
    "/:id",
    {
      preHandler: [authMiddleware, requireRole("admin")],
    },
    async (request: FastifyRequest, reply: FastifyReply) => {
      try {
        const { id } = request.params as { id: string };

        const order = await Order.findByIdAndUpdate(
          id,
          { 
            deleted: true, 
            deletedAt: new Date(),
            status: 'deleted'
          },
          { new: true },
        );

        if (!order) {
          return reply.status(404).send({
            success: false,
            error: "Order not found",
          });
        }

        return reply.send({
          success: true,
          message: "Order deleted successfully",
          data: order,
        });
      } catch (error) {
        throw error;
      }
    },
  );

  // Get user orders (with auth)
  fastify.get(
    "/my",
    {
      preHandler: [authMiddleware],
    },
    async (request: FastifyRequest, reply: FastifyReply) => {
      const userId = (request.user as any).userId;
      
      const orders = await Order.find({ 
        userId, 
        deleted: false 
      }).sort({ createdAt: -1 });

      return reply.send({
        success: true,
        data: orders,
      });
    },
  );

  // Cancel/delete user's own order (soft delete)
  fastify.delete(
    "/my/:id",
    {
      preHandler: [authMiddleware],
    },
    async (request: FastifyRequest, reply: FastifyReply) => {
      try {
        const { id } = request.params as { id: string };
        const userId = (request.user as any).userId;

        const order = await Order.findOne({ _id: id, userId });

        if (!order) {
          return reply.status(404).send({
            success: false,
            error: "Order not found",
          });
        }

        // Only allow cancellation of pending orders
        if (order.status !== 'pending') {
          return reply.status(400).send({
            success: false,
            error: "Cannot cancel order that is already being processed",
          });
        }

        order.deleted = true;
        order.deletedAt = new Date();
        order.status = 'cancelled';
        await order.save();

        return reply.send({
          success: true,
          message: "Order cancelled successfully",
          data: order,
        });
      } catch (error) {
        throw error;
      }
    },
  );
}
