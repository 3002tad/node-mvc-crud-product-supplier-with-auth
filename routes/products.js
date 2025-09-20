const express = require('express');
const router = express.Router();
const product = require('../controllers/productController');
const requireLogin = require('../middleware/auth');

router.get('/', product.index); // allow view/search without login
router.get('/create', requireLogin, product.create);
router.post('/', requireLogin, product.store);
router.get('/:id/edit', requireLogin, product.edit);
router.put('/:id', requireLogin, product.update);
router.delete('/:id', requireLogin, product.delete);

module.exports = router;
