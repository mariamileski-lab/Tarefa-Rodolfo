const express = require('express');
const OrderProcessor = require('../models/OrderProcessor');

const router = express.Router();

router.post('/process', (req, res) => {
  const orderData = req.body; // Espera { items: [{price, qnt}], coupon, email }
  
  const processor = new OrderProcessor();
  const result = processor.process(orderData);
  
  res.json(result);
});

module.exports = router;