
const router = require('express').Router();
const Cart = require('../models/Cart');
const auth = require('../middleware/auth');

router.get('/', auth, async (req, res) => {
  res.json(await Cart.findOne({ user: req.user.id }));
});

module.exports = router;
