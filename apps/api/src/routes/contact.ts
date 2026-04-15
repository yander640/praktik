import { FastifyInstance, FastifyRequest, FastifyReply } from "fastify";
import { z } from "zod";
import { ContactMessage } from "../models/ContactMessage.js";

const contactSchema = z.object({
  name: z.string().min(2).max(100),
  email: z.string().email(),
  phone: z.string().optional(),
  message: z.string().min(10).max(2000),
});

export default async function contactRoutes(
  fastify: FastifyInstance,
): Promise<void> {
  // Submit contact message
  fastify.post(
    "/",
    async (request: FastifyRequest, reply: FastifyReply) => {
      try {
        const body = contactSchema.parse(request.body);

        const contactMessage = new ContactMessage({
          name: body.name,
          email: body.email,
          phone: body.phone,
          message: body.message,
        });

        await contactMessage.save();

        return reply.status(201).send({
          success: true,
          message: "Сообщение успешно отправлено. Мы свяжемся с вами в ближайшее время.",
          data: contactMessage,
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

  // Get all contact messages (admin only)
  fastify.get(
    "/",
    {
      preHandler: [
        (request: FastifyRequest, reply: FastifyReply) => {
          // Simple admin check - in production use proper auth
          const authHeader = request.headers.authorization;
          if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return reply.status(401).send({ error: 'Unauthorized' });
          }
          // Here you would verify the token and check admin role
        },
      ],
    },
    async (request: FastifyRequest, reply: FastifyReply) => {
      const messages = await ContactMessage.find()
        .sort({ createdAt: -1 })
        .limit(50);

      return reply.send({
        success: true,
        data: messages,
      });
    },
  );
}