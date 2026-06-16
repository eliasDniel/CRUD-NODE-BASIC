const express = require('express');
const router = express.Router();
const { getAll, search, getById, create, update, remove } = require('../controllers/product_controllers');

router.get('/', getAll);
router.get('/search', search); // 👈 DEBE ir antes de /:id
router.get('/:id', getById);
router.post('/', create);
router.put('/:id', update);
router.delete('/:id', remove);


module.exports = router;