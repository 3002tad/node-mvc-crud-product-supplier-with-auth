const Supplier = require('../models/Supplier');
const Product = require('../models/Product');

exports.home = async (req, res) => {
  const suppliers = await Supplier.find().sort('name');
  // show 10 latest products
  const products = await Product.find().populate('supplierId').sort('-createdAt').limit(10);
  res.render('index', { suppliers, products });
};
