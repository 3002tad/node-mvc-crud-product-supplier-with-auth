const express = require('express');
const session = require('express-session');
const mongoose = require('mongoose');
const path = require('path');
const methodOverride = require('method-override');
const engine = require('ejs-mate');   
require('dotenv').config();

const app = express();

// --- DB ---
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/mvc_crud_app';
mongoose.connect(MONGO_URI).then(()=>console.log('MongoDB connected')).catch(err=>console.error(err));

// --- View engine & static ---
app.engine('ejs', engine);    
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, 'public')));

// --- Middlewares ---
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(methodOverride('_method'));
app.use(session({
  secret: process.env.SESSION_SECRET || 'dev_secret',
  resave: false,
  saveUninitialized: false,
  cookie: { httpOnly: true, maxAge: 1000 * 60 * 60 * 8 } // 8 hours
}));

// expose session to views
app.use((req, res, next) => {
  res.locals.session = req.session;
  next();
});

// --- Routes ---
app.use('/', require('./routes/index'));
app.use('/auth', require('./routes/auth'));
app.use('/suppliers', require('./routes/suppliers'));
app.use('/products', require('./routes/products'));

// --- 404 handler ---
app.use((req, res) => {
  res.status(404).render('404', { url: req.originalUrl });
});

// --- start ---
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
