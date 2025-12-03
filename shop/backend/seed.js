const mongoose = require('mongoose');
const Product = require('./models/Product');
require('dotenv').config();

const products = [
  {
    name: 'Деревянная полка',
    price: 2500,
    image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=500',
    description: 'Красивая деревянная полка для книг'
  },
  {
    name: 'Деревянный стол',
    price: 15000,
    image: 'https://images.unsplash.com/photo-1532372320572-cda25653a26d?w=500',
    description: 'Массивный деревянный стол из дуба'
  },
  {
    name: 'Деревянный стул',
    price: 3500,
    image: 'https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=500',
    description: 'Удобный деревянный стул ручной работы'
  },
  {
    name: 'Деревянная ваза',
    price: 1200,
    image: 'https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=500',
    description: 'Декоративная деревянная ваза'
  },
  {
    name: 'Деревянная рамка для фото',
    price: 800,
    image: 'https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=500',
    description: 'Элегантная рамка из натурального дерева'
  },
  {
    name: 'Деревянная шкатулка',
    price: 2000,
    image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=500',
    description: 'Резная деревянная шкатулка для украшений'
  },
  {
    name: 'Деревянная разделочная доска',
    price: 1500,
    image: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=500',
    description: 'Прочная разделочная доска из массива дерева'
  },
  {
    name: 'Деревянная подставка для цветов',
    price: 3200,
    image: 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=500',
    description: 'Стильная подставка для комнатных растений'
  },
  {
    name: 'Деревянная вешалка',
    price: 1800,
    image: 'https://images.unsplash.com/photo-1556911220-bff31c812dba?w=500',
    description: 'Настенная вешалка из натурального дерева'
  },
  {
    name: 'Деревянный комод',
    price: 25000,
    image: 'https://images.unsplash.com/photo-1581539250439-c96689b516dd?w=500',
    description: 'Вместительный комод из массива дуба'
  }
];

async function seed() {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/shop');
    console.log('Connected to MongoDB');

    await Product.deleteMany({});
    await Product.insertMany(products);
    console.log(`Successfully seeded ${products.length} products to database`);

    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
}

seed();

