const express = require('express');
const mysql = require('mysql');
const axios = require('axios');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '', // promijeni po potrebi
  database: 'dummyjson'
});

db.connect((err) => {
  if (err) {
    console.error('MySQL connection error:', err);
    process.exit(1);
  }
  console.log('Connected to MySQL');
});

// Dohvati podatke s DummyJSON i spremi u MySQL
app.get('/api/fetch-and-save', async (req, res) => {
  try {
    const response = await axios.get('https://dummyjson.com/products?limit=100');
    const products = response.data.products;

    for (const product of products) {
      db.query(
        `REPLACE INTO products 
        (id, title, description, price, discountPercentage, rating, stock, brand, category, thumbnail, images)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          product.id,
          product.title,
          product.description,
          product.price,
          product.discountPercentage,
          product.rating,
          product.stock,
          product.brand,
          product.category,
          product.thumbnail,
          JSON.stringify(product.images)
        ]
      );
    }
    res.json({ success: true, message: 'Podaci spremljeni u bazu!' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Dohvati podatke iz MySQL baze
app.get('/api/products', (req, res) => {
  db.query('SELECT * FROM products', (err, results) => {
    if (err) return res.status(500).send(err);
    results.forEach(r => r.images = JSON.parse(r.images || '[]'));
    res.json(results);
  });
});

// Dodaj novi proizvod
app.post('/api/products', (req, res) => {
  const { title, description, price, category, thumbnail } = req.body;
  db.query(
    `INSERT INTO products (title, description, price, category, thumbnail) VALUES (?, ?, ?, ?, ?)`,
    [title, description, price, category, thumbnail],
    (err, result) => {
      if (err) return res.status(500).send(err);
      res.json({ id: result.insertId, title, description, price, category, thumbnail });
    }
  );
});

// Uredi proizvod
app.put('/api/products/:id', (req, res) => {
  const { title, description, price, category, thumbnail } = req.body;
  db.query(
    `UPDATE products SET title=?, description=?, price=?, category=?, thumbnail=? WHERE id=?`,
    [title, description, price, category, thumbnail, req.params.id],
    (err) => {
      if (err) return res.status(500).send(err);
      res.json({ id: req.params.id, title, description, price, category, thumbnail });
    }
  );
});

// Obriši proizvod
app.delete('/api/products/:id', (req, res) => {
  db.query('DELETE FROM products WHERE id=?', [req.params.id], (err) => {
    if (err) return res.status(500).send(err);
    res.json({ success: true });
  });
});

app.listen(3000, () => console.log('API running on port 3000'));