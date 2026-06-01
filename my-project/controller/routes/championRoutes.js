const express = require('express');
const championController = require('../championController');

const router = express.Router();

router.get('/', championController.getAll);
router.get('/search', championController.search);
router.get('/tierlist', championController.getTierList);
router.get('/spotlight', championController.getSpotlight);
router.get('/:id/detail', championController.getDetail);
router.get('/:id', championController.getById);

module.exports = router;
