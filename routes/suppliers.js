const express = require('express');
const router = express.Router();
const supplier = require('../controllers/supplierController');
const requireLogin = require('../middleware/auth');

router.get('/', requireLogin, supplier.index);
router.get('/create', requireLogin, supplier.create);
router.post('/', requireLogin, supplier.store);
router.get('/:id/edit', requireLogin, supplier.edit);
router.put('/:id', requireLogin, supplier.update);
router.delete('/:id', requireLogin, supplier.delete);

module.exports = router;
