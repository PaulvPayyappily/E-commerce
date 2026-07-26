const express = require('express');
const cors = require('cors');
const pool = require('./db');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const authenticate = require('./middleware/authenticate');
const seedProducts = require('./seed');

const app = express();
const PORT = 5000;

const key = 'SECRETKEY066'

app.use(cors());
app.use(express.json());


app.post('/signup', async (req, res) => {
  const { name, email,phone_number, password } = req.body;

  try {
    const hashedPassword = await bcrypt.hash(password, 10);

    const result = await pool.query(
      'INSERT INTO users (name, email,phone_number, password) VALUES ($1, $2, $3, $4) RETURNING *',
      [name, email,phone_number, hashedPassword]
    );

    res.status(200).json({ message: 'User created', user: result.rows[0] });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/verify',authenticate, async (req, res) => {


  res.status(200).json({email:req.email});
  
});

app.post('/signin', async (req, res) => {
  const { email, password } = req.body;

  try {
    const result = await pool.query('SELECT * FROM users WHERE email = $1', [email]);

    if (result.rows.length === 0) {
      return res.status(400).json({ error: 'Invalid credentials' });
    }

    const user = result.rows[0];
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(400).json({ error: 'Either Email or Password is incorrect'})
    }
    
    const token = jwt.sign({user:user},key,{expiresIn:'1h'})
    res.status(200).json({ message: 'Login successful',token:token});

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


app.get('/getproducts', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM products');
    
    // Instead of throwing an error, just return an empty array!
    res.status(200).json({ products: result.rows });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/getproduct/:id', async (req, res) => {
  const { id } = req.params;

  try {
    const result = await pool.query('SELECT * FROM products WHERE id = $1', [id]);

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Product not found' });
    }

    res.status(200).json({ product: result.rows[0] });

  } catch (err) {
    console.error('Error fetching product:', err);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

app.post('/addtocart',authenticate, async (req, res) => {
  const { productid } = req.body;
   const email = req.email
   console.log(productid,email)
  try {
    const result =await pool.query(
      `INSERT INTO cart (email, product_id, quantity)
       VALUES ($1, $2, 1)
       ON CONFLICT (email, product_id)
       DO UPDATE SET quantity = cart.quantity + 1 RETURNING *`,
      [email, productid]
    );

      return res.status(200).json({data: result.rows[0]});

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/getcartproducts', authenticate , async (req, res) => {
  const email = req.email
  try {
    const result = await pool.query(`
      SELECT 
        p.*, 
        c.quantity 
      FROM cart c
      INNER JOIN products p ON c.product_id = p.id
      WHERE c.email = $1
    `, [email]);

    if (result.rows.length === 0) {
  return res.status(200).json({ data: [], Total: 0 });
}

    const total = result.rows.reduce((sum,item)=>{
    return sum + parseFloat(item.price)*parseFloat(item.quantity)
  },0)

   return res.status(200).json({data:result.rows,Total:total});

  } catch (err) {
    console.error('Error fetching product:', err);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});


app.post('/quantity', async (req, res) => {
  const { id, qty } = req.body; 
  try {
    const result = await pool.query(
      `UPDATE cart SET quantity=$1 WHERE product_id=$2 RETURNING *`,
      [qty, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Product not found' });
    }

    return res.status(200).json({ data: result.rows[0] });

  } catch (err) {
    console.error('Error updating product quantity:', err);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

app.post('/removeproduct', authenticate , async (req, res) => {
  const {id} = req.body
  try {
    const result = await pool.query(
  `DELETE FROM cart WHERE product_id = $1 RETURNING *`,
  [id]
);


    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Product not found' });
    }

   return res.status(200).json({data:result.rows[0]});

  } catch (err) {
    console.error('Error fetching product:', err);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});



const startServer = async () => {
  try {
    // 1. Seed the database first
    console.log("Checking database seed status...");
    await seedProducts(); 
    
    // 2. Start the server ONLY after the database is ready
    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  } catch (err) {
    console.error("Fatal error during server startup:", err);
  }
};

// 3. Trigger the function
startServer();