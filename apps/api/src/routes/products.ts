import { FastifyInstance, FastifyRequest, FastifyReply } from 'fastify';
import { z } from 'zod';
import { products, categories } from '../data/products.js';
import { authMiddleware } from '../middleware/auth.js';
import { requireRole } from '../middleware/role.js';
import path from 'path';
import fs from 'fs/promises';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const uploadsDir = path.join(__dirname, '..', '..', 'public', 'uploads', 'products');

const createProductSchema = z.object({
  name: z.string().min(2),
  description: z.string().min(10),
  fullDescription: z.string().optional(),
  materials: z.string().optional(),
  dimensions: z.object({
    width: z.number().positive(),
    height: z.number().positive(),
    depth: z.number().positive(),
    unit: z.enum(['cm', 'mm']).optional().default('cm'),
  }).optional(),
  weight: z.number().positive().optional(),
  features: z.array(z.string()).optional(),
  careInstructions: z.string().optional(),
  warranty: z.string().optional(),
  price: z.number().positive(),
  categoryId: z.string(),
  images: z.array(z.string()).optional(),
  inStock: z.boolean().optional(),
});

const updateProductSchema = createProductSchema.partial();

const filterSchema = z.object({
  categoryId: z.string().optional(),
  minPrice: z.coerce.number().optional(),
  maxPrice: z.coerce.number().optional(),
  inStock: z.coerce.boolean().optional(),
  search: z.string().optional(),
  page: z.coerce.number().positive().default(1),
  limit: z.coerce.number().positive().default(12),
});

// Хелпер: получить категорию по ID
function getCategoryById(id: string) {
  return categories.find(c => c._id === id) || null;
}

// Хелпер: получить продукт с populated категорией
function getProductWithCategory(product: typeof products[0]) {
  const category = getCategoryById(product.categoryId);
  return {
    ...product,
    categoryId: category || product.categoryId,
  };
}

export default async function productRoutes(fastify: FastifyInstance): Promise<void> {
  // Обеспечиваем существование директории uploads
  try {
    await fs.mkdir(uploadsDir, { recursive: true });
  } catch (err) {
    // ignore
  }

  // Get all products
  fastify.get('/', async (request: FastifyRequest, reply: FastifyReply) => {
    try {
      const query = filterSchema.parse(request.query);

      let filtered = [...products];

      // Фильтрация по категории
      if (query.categoryId) {
        const category = categories.find(c => c._id === query.categoryId || c.slug === query.categoryId);
        if (category) {
          filtered = filtered.filter(p => p.categoryId === category._id);
        } else {
          filtered = filtered.filter(p => p.categoryId === query.categoryId);
        }
      }

      // Фильтрация по цене
      if (query.minPrice !== undefined || query.maxPrice !== undefined) {
        filtered = filtered.filter(p => {
          if (query.minPrice !== undefined && p.price < query.minPrice) return false;
          if (query.maxPrice !== undefined && p.price > query.maxPrice) return false;
          return true;
        });
      }

      // Фильтрация по наличию
      if (query.inStock !== undefined) {
        filtered = filtered.filter(p => p.inStock === query.inStock);
      }

      // Поиск
      if (query.search) {
        const searchLower = query.search.toLowerCase();
        filtered = filtered.filter(p =>
          p.name.toLowerCase().includes(searchLower) ||
          p.description.toLowerCase().includes(searchLower) ||
          (p.fullDescription && p.fullDescription.toLowerCase().includes(searchLower))
        );
      }

      // Пагинация
      const skip = (query.page - 1) * query.limit;
      const paginated = filtered.slice(skip, skip + query.limit);

      const result = paginated.map(getProductWithCategory);

      return reply.send({
        success: true,
        data: {
          items: result,
          total: filtered.length,
          page: query.page,
          limit: query.limit,
          totalPages: Math.ceil(filtered.length / query.limit),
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

  // Get product by ID
  fastify.get('/:id', async (request: FastifyRequest, reply: FastifyReply) => {
    const { id } = request.params as { id: string };

    const product = products.find(p => p._id === id);

    if (!product) {
      return reply.status(404).send({
        success: false,
        error: 'Product not found',
      });
    }

    return reply.send({
      success: true,
      data: getProductWithCategory(product),
    });
  });

  // Upload image for product (admin only)
  fastify.post('/:id/upload-image', {
    preHandler: [authMiddleware, requireRole('admin')],
  }, async (request: FastifyRequest, reply: FastifyReply) => {
    const { id } = request.params as { id: string };

    const product = products.find(p => p._id === id);
    if (!product) {
      return reply.status(404).send({
        success: false,
        error: 'Product not found',
      });
    }

    // Проверяем, что это multipart
    if (!(request as any).isMultipart()) {
      return reply.status(400).send({
        success: false,
        error: 'Request must be multipart/form-data',
      });
    }

    const parts = (request as any).parts();
    for await (const part of parts) {
      if (part.type === 'file' && part.fieldname === 'image') {
        // Генерируем уникальное имя файла
        const timestamp = Date.now();
        const ext = path.extname(part.filename);
        const fileName = `${id}-${timestamp}${ext}`;
        const filePath = path.join(uploadsDir, fileName);

        // Сохраняем файл
        const fileBuffer = await part.toBuffer();
        await fs.writeFile(filePath, fileBuffer);

        // Возвращаем URL
        const imageUrl = `/uploads/products/${fileName}`;

        // Добавляем URL к продукту
        product.images.push(imageUrl);

        return reply.send({
          success: true,
          data: { imageUrl },
        });
      }
    }

    return reply.status(400).send({
      success: false,
      error: 'No image file provided',
    });
  });

  // Create product (admin only)
  fastify.post('/', {
    preHandler: [authMiddleware, requireRole('admin')],
  }, async (request: FastifyRequest, reply: FastifyReply) => {
    try {
      const body = createProductSchema.parse(request.body);

      const newProduct = {
        _id: `prod_${Date.now()}`,
        ...body,
        fullDescription: body.fullDescription || '',
        materials: body.materials || '',
        weight: body.weight || 0,
        features: body.features || [],
        careInstructions: body.careInstructions || '',
        warranty: body.warranty || '',
        images: body.images || [],
        inStock: body.inStock ?? true,
        dimensions: body.dimensions || { width: 0, height: 0, depth: 0, unit: 'cm' },
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      products.push(newProduct);

      return reply.status(201).send({
        success: true,
        data: getProductWithCategory(newProduct),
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

  // Update product (admin only)
  fastify.put('/:id', {
    preHandler: [authMiddleware, requireRole('admin')],
  }, async (request: FastifyRequest, reply: FastifyReply) => {
    try {
      const { id } = request.params as { id: string };
      const body = updateProductSchema.parse(request.body);

      const index = products.findIndex(p => p._id === id);
      if (index === -1) {
        return reply.status(404).send({
          success: false,
          error: 'Product not found',
        });
      }

      products[index] = {
        ...products[index],
        ...body,
        updatedAt: new Date(),
      };

      return reply.send({
        success: true,
        data: getProductWithCategory(products[index]),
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

  // Delete product (admin only)
  fastify.delete('/:id', {
    preHandler: [authMiddleware, requireRole('admin')],
  }, async (request: FastifyRequest, reply: FastifyReply) => {
    const { id } = request.params as { id: string };

    const index = products.findIndex(p => p._id === id);
    if (index === -1) {
      return reply.status(404).send({
        success: false,
        error: 'Product not found',
      });
    }

    products.splice(index, 1);

    return reply.send({
      success: true,
      data: { message: 'Product deleted' },
    });
  });
}
