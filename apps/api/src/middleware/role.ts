import { FastifyRequest, FastifyReply } from 'fastify';

interface JwtPayload {
  userId: string;
  email: string;
  role: 'admin' | 'customer';
}

export function requireRole(...roles: ('admin' | 'customer')[]) {
  return async function (
    request: FastifyRequest,
    reply: FastifyReply
  ): Promise<void> {
    try {
      const user = request.user as JwtPayload;
      
      if (!user || !roles.includes(user.role)) {
        reply.status(403).send({
          success: false,
          error: 'Forbidden',
        });
      }
    } catch (error) {
      reply.status(403).send({
        success: false,
        error: 'Forbidden',
      });
    }
  };
}