const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

let users = []; // Temporary users list
let cart = [];  // Temporary cart list

// 1. Sign Up API
app.post('/api/signup', (req, res) => {
  const { email, password } = req.body;
  if (users.find(u => u.email === email)) {
    return res.status(400).json({ message: 'Email pehle se registered hai!' });
  }
  users.push({ email, password });
  res.json({ message: 'Account ban gaya! Ab sign in karein.', user: { email } });
});

// 2. Sign In API
app.post('/api/login', (req, res) => {
  const { email, password } = req.body;
  const user = users.find(u => u.email === email && u.password === password);
  if (!user) {
    return res.status(401).json({ message: 'Galat email ya password!' });
  }
  res.json({ message: 'Login successful!', user: { email } });
});

// 3. Add to Cart API
app.post('/api/cart', (req, res) => {
  const { name, price, image } = req.body;
  const existing = cart.find(item => item.name === name);
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ name, price: Number(price), quantity: 1, image: image || '' });
  }
  res.json({ message: `${name} cart me add ho gaya!`, cart });
});

// 4. Get Cart API (cart.html aur cart-count ke liye)
app.get('/api/cart', (req, res) => {
  res.json(cart);
});

// 5. Remove from Cart API
app.delete('/api/cart/:name', (req, res) => {
  cart = cart.filter(item => item.name !== req.params.name);
  res.json({ message: 'Item hata diya gaya', cart });
});

app.listen(5000, () => {
  console.log('Fashion Hub backend chal raha hai: http://localhost:5000');
});