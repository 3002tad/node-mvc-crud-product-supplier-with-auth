const Product = require('../models/Product');
const Supplier = require('../models/Supplier');

exports.index = async (req, res) => {
  const { q, supplier } = req.query;
  const filter = {};
  if (q) filter.name = { $regex: q, $options: 'i' };
  if (supplier) filter.supplierId = supplier;

  const products = await Product.find(filter).populate('supplierId').sort('-createdAt');
  const suppliers = await Supplier.find().sort('name');
  res.render('products/index', { products, suppliers, q: q || '', supplier: supplier || '' });
};

exports.create = async (req, res) => {
  const suppliers = await Supplier.find().sort('name');
  res.render('products/form', { product: {}, suppliers, action: '/products', method: 'POST', title: 'Thêm sản phẩm' });
};

exports.store = async (req, res) => {
  await Product.create(req.body);
  res.redirect('/products');
};

exports.edit = async (req, res) => {
  const product = await Product.findById(req.params.id);
  const suppliers = await Supplier.find().sort('name');
  res.render('products/form', { product, suppliers, action: `/products/${product._id}?_method=PUT`, method: 'POST', title: 'Sửa sản phẩm' });
};

exports.update = async (req, res) => {
  await Product.findByIdAndUpdate(req.params.id, req.body);
  res.redirect('/products');
};

exports.delete = async (req, res) => {
  await Product.findByIdAndDelete(req.params.id);
  res.redirect('/products');
};
