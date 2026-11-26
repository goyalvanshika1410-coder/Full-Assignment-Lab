const express = require('express');
const app = express();

app.use(express.json());
app.use(express.static('public'));

let products = [
  { id: 1, name: 'Smartphone', price: 20000, rating: 4.5 },
  { id: 2, name: 'Smart Watch', price: 5000, rating: 4.1 },
  { id: 3, name: 'Backpack', price: 1200, rating: 4.3 }
];

app.get('/api/products', (req, res) => res.json(products));

app.post('/api/products', (req, res) => {
  const { name, price, rating } = req.body;
  if (!name || price == null || rating == null) {
    return res.status(400).json({ error: 'name, price and rating are required' });
  }
  const product = {
    id: products.length ? products[products.length - 1].id + 1 : 1,
    name,
    price: Number(price),
    rating: Number(rating)
  };
  products.push(product);
  res.status(201).json(product);
});

app.listen(3000, () => console.log('API running at http://localhost:3000'));
