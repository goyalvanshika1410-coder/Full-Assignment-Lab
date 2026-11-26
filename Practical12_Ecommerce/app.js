const express = require('express');
const mongoose = require('mongoose');
const session = require('express-session');
const Product = require('./models/Product');
const Order = require('./models/Order');

const app = express();
const SELLER_PASSWORD = 'admin123';

mongoose.connect('mongodb://127.0.0.1:27017/ecommerce')
  .then(() => console.log('MongoDB connected'));

app.set('view engine', 'ejs');
app.use(express.urlencoded({ extended: true }));
app.use(session({ secret: 'shop-secret', resave: false, saveUninitialized: true }));

// make cart info available in every view
app.use((req, res, next) => {
  req.session.cart = req.session.cart || {};
  req.session.orderIds = req.session.orderIds || [];
  res.locals.cartCount = Object.values(req.session.cart).reduce((a, b) => a + b, 0);
  res.locals.isSeller = !!req.session.seller;
  next();
});

// helper: build cart items and total from session
async function getCart(req) {
  const ids = Object.keys(req.session.cart);
  const products = await Product.find({ _id: { $in: ids } });
  const items = products.map(p => ({
    id: p._id, name: p.name, price: p.price, qty: req.session.cart[p._id]
  }));
  const total = items.reduce((s, i) => s + i.price * i.qty, 0);
  return { items, total };
}

// ---------- CUSTOMER SIDE ----------

// all products
app.get('/', async (req, res) => {
  res.render('index', { products: await Product.find() });
});

// add to cart
app.post('/cart/add/:id', (req, res) => {
  const id = req.params.id;
  req.session.cart[id] = (req.session.cart[id] || 0) + 1;
  res.redirect('/');
});

// remove from cart
app.post('/cart/remove/:id', (req, res) => {
  delete req.session.cart[req.params.id];
  res.redirect('/cart');
});

// view cart
app.get('/cart', async (req, res) => {
  res.render('cart', await getCart(req));
});

// checkout page
app.get('/checkout', async (req, res) => {
  const cart = await getCart(req);
  if (cart.items.length === 0) return res.redirect('/cart');
  res.render('checkout', { total: cart.total, error: null });
});

// payment + place order
app.post('/checkout', async (req, res) => {
  const cart = await getCart(req);
  const { name, address, card, expiry, cvv } = req.body;
  const cardNumber = (card || '').replace(/\s/g, '');
  if (!/^\d{16}$/.test(cardNumber) || !/^\d{3}$/.test(cvv || '')) {
    return res.render('checkout', { total: cart.total, error: 'Invalid card details' });
  }
  const order = await Order.create({
    items: cart.items.map(i => ({ name: i.name, price: i.price, qty: i.qty })),
    total: cart.total,
    customer: name,
    address,
    paymentId: 'PAY' + Date.now()
  });
  req.session.orderIds.push(order._id.toString());
  req.session.cart = {};
  res.redirect('/orders');
});

// successful orders
app.get('/orders', async (req, res) => {
  const orders = await Order.find({ _id: { $in: req.session.orderIds } }).sort({ createdAt: -1 });
  res.render('orders', { orders });
});

// ---------- SELLER MASTER PANEL ----------

function sellerOnly(req, res, next) {
  if (req.session.seller) return next();
  res.redirect('/seller/login');
}

app.get('/seller/login', (req, res) => res.render('seller-login', { error: null }));

app.post('/seller/login', (req, res) => {
  if (req.body.password === SELLER_PASSWORD) {
    req.session.seller = true;
    return res.redirect('/seller');
  }
  res.render('seller-login', { error: 'Wrong password' });
});

app.get('/seller/logout', (req, res) => { req.session.seller = false; res.redirect('/'); });

app.get('/seller', sellerOnly, async (req, res) => {
  res.render('seller', { products: await Product.find() });
});

app.get('/seller/new', sellerOnly, (req, res) => {
  res.render('product-form', { p: {}, action: '/seller/products' });
});

app.post('/seller/products', sellerOnly, async (req, res) => {
  await Product.create(req.body);
  res.redirect('/seller');
});

app.get('/seller/edit/:id', sellerOnly, async (req, res) => {
  const p = await Product.findById(req.params.id);
  res.render('product-form', { p, action: '/seller/products/' + p._id });
});

app.post('/seller/products/:id', sellerOnly, async (req, res) => {
  await Product.findByIdAndUpdate(req.params.id, req.body);
  res.redirect('/seller');
});

app.listen(3000, () => console.log('Shop running at http://localhost:3000'));
