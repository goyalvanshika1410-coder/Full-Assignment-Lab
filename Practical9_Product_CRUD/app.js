const express = require('express');
const methodOverride = require('method-override');
const app = express();

app.set('view engine', 'ejs');
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride('_method'));

let products = [
  { id: 1, name: 'Laptop', price: 55000, description: '14 inch, 16GB RAM' },
  { id: 2, name: 'Headphones', price: 1500, description: 'Wireless, noise cancelling' }
];
let nextId = 3;

// READ all
app.get('/products', (req, res) => res.render('index', { products }));

// CREATE form
app.get('/products/new', (req, res) => res.render('new'));

// CREATE
app.post('/products', (req, res) => {
  const { name, price, description } = req.body;
  products.push({ id: nextId++, name, price: Number(price), description });
  res.redirect('/products');
});

// READ one
app.get('/products/:id', (req, res) => {
  const p = products.find(x => x.id === Number(req.params.id));
  if (!p) return res.status(404).send('Product not found');
  res.render('show', { p });
});

// UPDATE form
app.get('/products/:id/edit', (req, res) => {
  const p = products.find(x => x.id === Number(req.params.id));
  if (!p) return res.status(404).send('Product not found');
  res.render('edit', { p });
});

// UPDATE
app.put('/products/:id', (req, res) => {
  const p = products.find(x => x.id === Number(req.params.id));
  if (!p) return res.status(404).send('Product not found');
  p.name = req.body.name;
  p.price = Number(req.body.price);
  p.description = req.body.description;
  res.redirect('/products/' + p.id);
});

// DELETE
app.delete('/products/:id', (req, res) => {
  products = products.filter(x => x.id !== Number(req.params.id));
  res.redirect('/products');
});

app.listen(3000, () => console.log('Server running at http://localhost:3000/products'));
