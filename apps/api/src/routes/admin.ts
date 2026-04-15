import { FastifyInstance, FastifyRequest, FastifyReply } from 'fastify';
import { Product } from '../models/Product.js';
import { Order } from '../models/Order.js';
import { User } from '../models/User.js';
import { authMiddleware } from '../middleware/auth.js';
import { requireRole } from '../middleware/role.js';

export default async function adminRoutes(fastify: FastifyInstance): Promise<void> {
  // Get dashboard stats
  fastify.get('/stats', {
    preHandler: [authMiddleware, requireRole('admin')],
  }, async (request: FastifyRequest, reply: FastifyReply) => {
    // Реальные данные из MongoDB
    const totalProducts = await Product.countDocuments();
    const totalUsers = await User.countDocuments();
    const totalOrders = await Order.countDocuments({ deleted: false });
    const pendingOrders = await Order.countDocuments({ status: 'pending', deleted: false });

    // Выручка — сумма всех доставленных заказов
    const deliveredOrders = await Order.find({ status: 'delivered', deleted: false });
    const totalRevenue = deliveredOrders.reduce((sum, order) => sum + order.totalAmount, 0);

    // Новые пользователи на этой неделе
    const startOfWeek = new Date();
    startOfWeek.setDate(startOfWeek.getDate() - startOfWeek.getDay());
    startOfWeek.setHours(0, 0, 0, 0);
    const newUsersThisWeek = await User.countDocuments({ createdAt: { $gte: startOfWeek } });

    // Новые товары на этой неделе
    const newProductsThisWeek = await Product.countDocuments({ createdAt: { $gte: startOfWeek } });

    // Последние 5 заказов
    const recentOrders = await Order.find({ deleted: false })
      .sort({ createdAt: -1 })
      .limit(5)
      .populate('userId', 'name email');

    // Популярные товары — можно сортировать по количеству заказов или просмотрам
    // Сейчас сортируем по дате создания (новые)
    const topProducts = await Product.find()
      .sort({ createdAt: -1 })
      .limit(5)
      .populate('categoryId', 'name');

    // Рост выручки за месяц (сравнение с предыдущим месяцем)
    const startOfMonth = new Date();
    startOfMonth.setDate(1);
    startOfMonth.setHours(0, 0, 0, 0);
    const thisMonthRevenue = await Order.find({
      status: 'delivered',
      deleted: false,
      createdAt: { $gte: startOfMonth },
    }).then(orders => orders.reduce((sum, o) => sum + o.totalAmount, 0));

    const prevMonthStart = new Date(startOfMonth);
    prevMonthStart.setMonth(prevMonthStart.getMonth() - 1);
    const prevMonthRevenue = await Order.find({
      status: 'delivered',
      deleted: false,
      createdAt: { $gte: prevMonthStart, $lt: startOfMonth },
    }).then(orders => orders.reduce((sum, o) => sum + o.totalAmount, 0));

    const revenueGrowth = prevMonthRevenue > 0
      ? Math.round(((thisMonthRevenue - prevMonthRevenue) / prevMonthRevenue) * 100)
      : thisMonthRevenue > 0 ? 100 : 0;

    return reply.send({
      success: true,
      data: {
        totalProducts,
        totalOrders,
        totalUsers,
        totalRevenue,
        pendingOrders,
        newUsersThisWeek,
        newProductsThisWeek,
        revenueGrowth,
        recentOrders,
        topProducts,
      },
    });
  });
}
