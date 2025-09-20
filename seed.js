// seed.js
const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config();

const Supplier = require('./models/Supplier');
const Product = require('./models/Product');
const User = require('./models/User');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/mvc_crud_app';

async function seed() {
  try {
    await mongoose.connect(MONGO_URI);
    console.log("Connected to MongoDB");

    // Xóa dữ liệu cũ
    await Supplier.deleteMany({});
    await Product.deleteMany({});
    await User.deleteMany({});

    // Thêm user mẫu
    const user = new User({
      username: "admin",
      password: "123456",  // sẽ được bcrypt hash tự động
      email: "admin@example.com",
      phone: "0123456789"
    });
    await user.save();
    console.log("✅ User created: admin / 123456");

    // Thêm suppliers mẫu
    const suppliers = await Supplier.insertMany([
      { name: "Công ty A", address: "123 Lê Lợi, Q1, TP.HCM", phone: "0909000111" },
      { name: "Công ty B", address: "456 Trần Hưng Đạo, Q5, TP.HCM", phone: "0909222333" }
    ]);
    console.log("✅ Suppliers created");

    // Thêm products mẫu
    await Product.insertMany([
      { name: "Laptop Dell", price: 15000000, quantity: 10, supplierId: suppliers[0]._id },
      { name: "Chuột Logitech", price: 300000, quantity: 50, supplierId: suppliers[0]._id },
      { name: "Bàn phím cơ Keychron", price: 2500000, quantity: 20, supplierId: suppliers[1]._id },
      { name: "Tai nghe Sony", price: 2000000, quantity: 15, supplierId: suppliers[1]._id }
    ]);
    console.log("✅ Products created");

    mongoose.disconnect();
    console.log("🌱 Seed finished!");
  } catch (err) {
    console.error("❌ Seed error:", err);
  }
}

seed();