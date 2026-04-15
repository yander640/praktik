import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import { User } from '../models/User.js';
import { Category } from '../models/Category.js';
import { Product } from '../models/Product.js';
import { env } from '../config/env.js';

const categories = [
  {
    name: 'Диваны',
    slug: 'divany',
    description: 'Мягкие диваны для гостиной и отдыха',
    image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=500',
  },
  {
    name: 'Кресла',
    slug: 'kresla',
    description: 'Удобные кресла для дома и офиса',
    image: 'https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=500',
  },
  {
    name: 'Столы',
    slug: 'stoly',
    description: 'Обеденные и рабочие столы',
    image: 'https://images.unsplash.com/photo-1611269154421-4e27233ac5c7?w=500',
  },
  {
    name: 'Стулья',
    slug: 'stulya',
    description: 'Стулья для кухни и столовой',
    image: 'https://images.unsplash.com/photo-1503602642458-232111445657?w=500',
  },
  {
    name: 'Кровати',
    slug: 'krovati',
    description: 'Кровати и спальные места',
    image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=500',
  },
  {
    name: 'Шкафы',
    slug: 'shkafy',
    description: 'Шкафы и системы хранения',
    image: 'https://images.unsplash.com/photo-1558997519-83ea9252edf8?w=500',
  },
];

const adminUser = {
  email: 'admin@vladimir-mebel.ru',
  password: 'admin123456',
  name: 'Администратор',
  role: 'admin' as const,
};

const customerUser = {
  email: 'customer@example.com',
  password: 'customer123',
  name: 'Иван Петров',
  role: 'customer' as const,
};

async function seed(): Promise<void> {
  try {
    await mongoose.connect(env.MONGODB_URI);
    console.log('Connected to MongoDB');

    // Clear existing data
    await User.deleteMany({});
    await Category.deleteMany({});
    await Product.deleteMany({});
    console.log('Cleared existing data');

    // Create users
    const admin = await User.create(adminUser);
    const customer = await User.create(customerUser);
    console.log('Created users');

    // Create categories
    const createdCategories = await Category.insertMany(categories);
    console.log('Created categories');

    // Create products for each category
    const categoryMap = new Map(createdCategories.map(c => [c.slug, c._id]));

    const productsData = [
      // Диваны
      {
        name: 'Диван "Комфорт"',
        description: 'Мягкий трёхместный диван с обивкой из велюра. Идеален для гостиной. Каркас из массива дерева, наполнитель - пенополиуретан высокой плотности.',
        price: 45990,
        categoryId: categoryMap.get('divany'),
        images: ['https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=500'],
        inStock: true,
      },
      {
        name: 'Диван-кровать "Модерн"',
        description: 'Удобный диван-кровать с механизмом трансформации "дельфин". Размер спального места 190x140 см.',
        price: 52990,
        categoryId: categoryMap.get('divany'),
        images: ['https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=500'],
        inStock: true,
      },
      {
        name: 'Угловой диван "Максимум"',
        description: 'Большой угловой диван для всей семьи. Места для хранения под сиденьями.',
        price: 78990,
        categoryId: categoryMap.get('divany'),
        images: ['https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=500'],
        inStock: true,
      },
      // Кресла
      {
        name: 'Кресло "Релакс"',
        description: 'Уютное кресло с высокой спинкой и подлокотниками. Обивка - натуральная ткань.',
        price: 18990,
        categoryId: categoryMap.get('kresla'),
        images: ['https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=500'],
        inStock: true,
      },
      {
        name: 'Кресло-качалка',
        description: 'Классическое кресло-качалка из массива бука. Идеально для чтения и отдыха.',
        price: 24990,
        categoryId: categoryMap.get('kresla'),
        images: ['https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=500'],
        inStock: true,
      },
      // Столы
      {
        name: 'Обеденный стол "Семейный"',
        description: 'Большой обеденный стол на 6 персон из массива дуба. Размеры 160x90 см.',
        price: 32990,
        categoryId: categoryMap.get('stoly'),
        images: ['https://images.unsplash.com/photo-1611269154421-4e27233ac5c7?w=500'],
        inStock: true,
      },
      {
        name: 'Письменный стол "Офис"',
        description: 'Эргономичный письменный стол с выдвижными ящиками. Покрытие - ламинат.',
        price: 15990,
        categoryId: categoryMap.get('stoly'),
        images: ['https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?w=500'],
        inStock: true,
      },
      {
        name: 'Журнальный столик "Лофт"',
        description: 'Стильный журнальный столик в индустриальном стиле. Столешница из массива дерева.',
        price: 8990,
        categoryId: categoryMap.get('stoly'),
        images: ['https://images.unsplash.com/photo-1532372320572-cda25653a26d?w=500'],
        inStock: true,
      },
      // Стулья
      {
        name: 'Стул "Классика"',
        description: 'Классический деревянный стул с мягким сиденьем. Цвет - натуральный дуб.',
        price: 4990,
        categoryId: categoryMap.get('stulya'),
        images: ['https://images.unsplash.com/photo-1503602642458-232111445657?w=500'],
        inStock: true,
      },
      {
        name: 'Стул "Модерн"',
        description: 'Современный стул с эргономичной спинкой. Металлический каркас.',
        price: 6990,
        categoryId: categoryMap.get('stulya'),
        images: ['https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=500'],
        inStock: true,
      },
      {
        name: 'Барный стул "Высота"',
        description: 'Высокий барный стул с подножкой. Высота сиденья - 75 см.',
        price: 7990,
        categoryId: categoryMap.get('stulya'),
        images: ['https://images.unsplash.com/photo-1503602642458-232111445657?w=500'],
        inStock: false,
      },
      // Кровати
      {
        name: 'Кровать "Сон"',
        description: 'Двуспальная кровать с мягким изголовьем. Размер спального места 200x180 см.',
        price: 42990,
        categoryId: categoryMap.get('krovati'),
        images: ['https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=500'],
        inStock: true,
      },
      {
        name: 'Кровать "Люкс"',
        description: 'Кровать премиум класса с ортопедическим основанием. Каркас из массива бука.',
        price: 68990,
        categoryId: categoryMap.get('krovati'),
        images: ['https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=500'],
        inStock: true,
      },
      {
        name: 'Кровать односпальная "Студия"',
        description: 'Компактная односпальная кровать для небольших комнат. Размер 200x90 см.',
        price: 18990,
        categoryId: categoryMap.get('krovati'),
        images: ['https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=500'],
        inStock: true,
      },
      // Шкафы
      {
        name: 'Шкаф-купе "Простор"',
        description: 'Вместительный шкаф-купе с зеркальными дверями. Ширина 240 см.',
        price: 54990,
        categoryId: categoryMap.get('shkafy'),
        images: ['https://images.unsplash.com/photo-1558997519-83ea9252edf8?w=500'],
        inStock: true,
      },
      {
        name: 'Шкаф "Классик"',
        description: 'Классический шкаф с распашными дверями из массива сосны.',
        price: 38990,
        categoryId: categoryMap.get('shkafy'),
        images: ['https://images.unsplash.com/photo-1558997519-83ea9252edf8?w=500'],
        inStock: true,
      },
      {
        name: 'Комод "Уют"',
        description: 'Компактный комод с 4 выдвижными ящиками. Идеален для спальни.',
        price: 16990,
        categoryId: categoryMap.get('shkafy'),
        images: ['https://images.unsplash.com/photo-1558997519-83ea9252edf8?w=500'],
        inStock: true,
      },
    ];

    await Product.insertMany(productsData);
    console.log('Created products');

    console.log('✅ Seed completed successfully!');
    console.log(`Created ${createdCategories.length} categories`);
    console.log(`Created ${productsData.length} products`);
    console.log(`Created 2 users (admin: ${adminUser.email}, customer: ${customerUser.email})`);

    process.exit(0);
  } catch (error) {
    console.error('❌ Seed failed:', error);
    process.exit(1);
  }
}

seed();