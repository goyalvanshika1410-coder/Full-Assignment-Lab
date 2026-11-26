const express = require('express');
const app = express();

app.set('view engine', 'ejs');
app.use(express.urlencoded({ extended: true }));

// 1. GET home
app.get('/', (req, res) => res.render('index', { title: 'Home' }));

// 2. GET about
app.get('/about', (req, res) => res.render('about', { title: 'About Us' }));

// 3. GET services
app.get('/services', (req, res) => {
  const services = ['Web Design', 'App Development', 'SEO', 'Hosting'];
  res.render('services', { title: 'Services', services });
});

// 4. GET contact form
app.get('/contact', (req, res) => res.render('contact', { title: 'Contact' }));

// 5. POST contact form
app.post('/contact', (req, res) => {
  const { name, email, message } = req.body;
  res.render('thanks', { title: 'Thank You', name, email, message });
});

app.listen(3000, () => console.log('Server running at http://localhost:3000'));
