// /Backend/seed.js
const axios = require('axios');
const pool = require('./db'); // Reuses your existing secure connection

async function seedProducts() {
  try {
    // 1. Check if the database already has products
    const check = await pool.query('SELECT COUNT(*) FROM products');
    
    if (parseInt(check.rows[0].count) > 0) {
      console.log("✅ Database already seeded. Skipping API fetch.");
      return;
    }

    console.log("⏳ First time run detected! Fetching products from DummyJSON...");
    const res = await axios.get('https://dummyjson.com/products');
    const products = res.data.products;

    // 2. Insert the products
    for (const p of products) {
      await pool.query(
        `INSERT INTO products (
          title, description, price, category, brand,
          discount_percentage, rating, availability_status,
          thumbnail, images, dimensions,
          warranty_information, shipping_information, return_policy
        ) VALUES (
          $1, $2, $3, $4, $5,
          $6, $7, $8,
          $9, $10, $11,
          $12, $13, $14
        )`,
        [
          p.title,
          p.description,
          p.price,
          p.category,
          p.brand || 'Generic', // Fallback in case brand is missing
          p.discountPercentage,
          p.rating,
          p.stock > 0 ? 'In Stock' : 'Out of Stock',
          p.thumbnail,
          JSON.stringify(p.images), // Stringify arrays for JSONB columns
          JSON.stringify(p.dimensions || { width: 10, height: 20, depth: 5 }), 
          p.warrantyInformation || '1 year warranty',
          p.shippingInformation || 'Ships in 5-7 days',
          p.returnPolicy || '30-day return policy',
        ]
      );
    }
    console.log("✅ Products successfully inserted into PostgreSQL!");

  } catch (err) {
    console.error("❌ Error inserting seed data:", err.message);
  }
}

module.exports = seedProducts;