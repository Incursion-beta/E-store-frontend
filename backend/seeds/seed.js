const mongoose = require('mongoose');
const dotenv = require('dotenv');
const path = require('path');

dotenv.config({ path: path.join(__dirname, '..', '.env') });

const User = require('../models/User');
const Category = require('../models/Category');
const Product = require('../models/Product');
const Order = require('../models/Order');

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB connected for seeding...');

    // Clear existing data
    await Promise.all([
      User.deleteMany({}),
      Category.deleteMany({}),
      Product.deleteMany({}),
      Order.deleteMany({})
    ]);
    console.log('Cleared existing data');

    // Create admin user
    const admin = await User.create({
      username: 'admin',
      email: 'admin@gmail.com',
      password: 'admin123',
      role: 'admin'
    });

    // Create regular user
    const user = await User.create({
      username: 'john',
      email: 'john@example.com',
      password: 'password123',
      role: 'user'
    });

    console.log('Users created');

    // Create categories
    const [fashion, electronics, food] = await Category.create([
      { title: 'Fashion' },
      { title: 'Electronics' },
      { title: 'Food' }
    ]);
    console.log('Categories created');

    // Create products
    const products = await Product.create([
      {
        title: 'Classic Cotton T-Shirt',
        description: 'A comfortable, breathable cotton t-shirt perfect for everyday wear. Available in multiple colors with a modern slim fit design.',
        price: 599,
        category: fashion._id,
        images: [
          'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400',
          'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=400'
        ],
        stock: 50,
        reviews: [
          { user: 'john', rating: 4, review: 'Great quality fabric, fits well!' },
          { user: 'admin', rating: 5, review: 'Best t-shirt I have bought online.' }
        ]
      },
      {
        title: 'Denim Jacket',
        description: 'Classic denim jacket with a timeless design. Features button closure, chest pockets, and a comfortable regular fit.',
        price: 2499,
        category: fashion._id,
        images: [
          'https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=400'
        ],
        stock: 25,
        reviews: [
          { user: 'john', rating: 5, review: 'Love the look and feel of this jacket!' }
        ]
      },
      {
        title: 'Running Sneakers',
        description: 'Lightweight running shoes with cushioned sole for maximum comfort. Breathable mesh upper keeps your feet cool during workouts.',
        price: 3999,
        category: fashion._id,
        images: [
          'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400'
        ],
        stock: 30,
        reviews: []
      },
      {
        title: 'Wireless Bluetooth Headphones',
        description: 'Premium over-ear wireless headphones with active noise cancellation. Up to 30 hours battery life with deep bass and crystal clear audio.',
        price: 4999,
        category: electronics._id,
        images: [
          'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400'
        ],
        stock: 40,
        reviews: [
          { user: 'john', rating: 5, review: 'Amazing sound quality and battery life!' },
          { user: 'admin', rating: 4, review: 'Great headphones, noise cancellation works well.' }
        ]
      },
      {
        title: 'Smart Watch Pro',
        description: 'Feature-packed smartwatch with heart rate monitor, GPS, sleep tracking, and water resistance up to 50m. Compatible with iOS and Android.',
        price: 8999,
        category: electronics._id,
        images: [
          'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400'
        ],
        stock: 15,
        reviews: [
          { user: 'john', rating: 4, review: 'Good watch, but battery could be better.' }
        ]
      },
      {
        title: 'Portable Bluetooth Speaker',
        description: 'Compact and powerful Bluetooth speaker with 360-degree sound. Waterproof design, perfect for outdoor adventures. 12 hours of playtime.',
        price: 2999,
        category: electronics._id,
        images: [
          'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400'
        ],
        stock: 35,
        reviews: []
      },
      {
        title: 'Organic Dark Chocolate Box',
        description: 'Premium organic dark chocolate assortment. Made from single-origin cacao beans with rich, complex flavors. Box of 24 pieces.',
        price: 799,
        category: food._id,
        images: [
          'https://images.unsplash.com/photo-1549007994-cb92caebd54b?w=400'
        ],
        stock: 100,
        reviews: [
          { user: 'john', rating: 5, review: 'Absolutely delicious! Rich and smooth.' }
        ]
      },
      {
        title: 'Premium Green Tea Collection',
        description: 'A curated collection of finest green teas from around the world. Includes Matcha, Sencha, Jasmine, and Gunpowder varieties. 50 tea bags.',
        price: 499,
        category: food._id,
        images: [
          'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=400'
        ],
        stock: 60,
        reviews: [
          { user: 'admin', rating: 4, review: 'Nice variety, great taste.' }
        ]
      },
      {
        title: 'Artisan Coffee Beans',
        description: 'Hand-roasted premium Arabica coffee beans. Medium-dark roast with notes of chocolate and caramel. 500g bag.',
        price: 699,
        category: food._id,
        images: [
          'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=400'
        ],
        stock: 75,
        reviews: [
          { user: 'john', rating: 5, review: 'Best coffee beans I have ever had!' },
          { user: 'admin', rating: 5, review: 'Rich aroma and perfect roast level.' }
        ]
      }
    ]);

    console.log(`${products.length} products created`);
    console.log('\nSeed completed successfully!');
    console.log('\nTest accounts:');
    console.log('  Admin: admin@gmail.com / admin123');
    console.log('  User:  john@example.com / password123');

    process.exit(0);
  } catch (err) {
    console.error('Seed error:', err.message);
    process.exit(1);
  }
};

seedData();
