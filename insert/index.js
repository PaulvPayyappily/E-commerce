const axios = require('axios');
const { Client } = require('pg');

// PostgreSQL configuration
const client = new Client({
  user: 'postgres',        
  host: 'localhost',
  database: 'E-commerce',       
  password: '2231',     
  port: 5432
});

// Function to fetch from dummyjson and insert into PostgreSQL
async function insertProducts() {
  try {
    await client.connect();
    console.log("🟢 Connected to PostgreSQL");

    const res = await axios.get('https://dummyjson.com/products');
    const products = res.data.products;

    for (const p of products) {
      await client.query(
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
          p.brand,
          p.discountPercentage,
          p.rating,
          p.stock > 0 ? 'In Stock' : 'Out of Stock',
          p.thumbnail,
          p.images,
          JSON.stringify({ width: 10, height: 20, depth: 5 }), // dummy dimensions
          '1 year warranty',
          'Ships in 5-7 days',
          '30-day return policy',
        ]
      );
    }

    console.log("✅ Products inserted successfully.");
  } catch (err) {
    console.error("❌ Error inserting data:", err);
  } finally {
    await client.end();
    console.log("🔴 PostgreSQL connection closed.");
  }
}

insertProducts();
