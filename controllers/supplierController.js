const Supplier = require('../models/Supplier');

exports.index = async (req, res) => {
  const suppliers = await Supplier.find().sort('name');
  res.render('suppliers/index', { suppliers });
};

exports.create = (req, res) => {
  res.render('suppliers/form', { supplier: {}, action: '/suppliers', method: 'POST', title: 'Thêm nhà cung cấp' });
};

exports.store = async (req, res) => {
  await Supplier.create(req.body);
  res.redirect('/suppliers');
};

exports.edit = async (req, res) => {
  const supplier = await Supplier.findById(req.params.id);
  res.render('suppliers/form', { supplier, action: `/suppliers/${supplier._id}?_method=PUT`, method: 'POST', title: 'Sửa nhà cung cấp' });
};

exports.update = async (req, res) => {
  await Supplier.findByIdAndUpdate(req.params.id, req.body);
  res.redirect('/suppliers');
};

exports.delete = async (req, res) => {
  await Supplier.findByIdAndDelete(req.params.id);
  res.redirect('/suppliers');
};
