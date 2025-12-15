
const router = require('express').Router();
const Order = require('../models/Order');
const auth = require('../middleware/auth');

router.post('/', auth, async (req, res) => {
  res.json(await Order.create({ user: req.user.id, ...req.body }));
});

module.exports = router;
