const express = require('express');
const mongoose = require('mongoose');
const methodOverride = require('method-override');
const Product = require('./models/Product');

const app = express();

mongoose.connect('mongodb://127.0.0.1:27017/productdb')
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.log(err));

app.set('view engine', 'ejs');
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride('_method'));

// READ all
app.get('/products', async (req, res) => {
  const products = await Product.find();
  res.render('index', { products });
});

// CREATE form
app.get('/products/new', (req, res) => res.render('new'));

// CREATE
app.post('/products', async (req, res) => {
  await Product.create(req.body);
  res.redirect('/products');
});

// READ one
app.get('/products/:id', async (req, res) => {
  const p = await Product.findById(req.params.id);
  if (!p) return res.status(404).send('Product not found');
  res.render('show', { p });
});

// UPDATE form
app.get('/products/:id/edit', async (req, res) => {
  const p = await Product.findById(req.params.id);
  if (!p) return res.status(404).send('Product not found');
  res.render('edit', { p });
});

// UPDATE
app.put('/products/:id', async (req, res) => {
  await Product.findByIdAndUpdate(req.params.id, req.body, { runValidators: true });
  res.redirect('/products/' + req.params.id);
});

// DELETE
app.delete('/products/:id', async (req, res) => {
  await Product.findByIdAndDelete(req.params.id);
  res.redirect('/products');
});

app.listen(3000, () => console.log('Server running at http://localhost:3000/products'));
