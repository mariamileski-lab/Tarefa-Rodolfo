const OrderCalculator = require('../services/OrderCalculator');
const OrderPersistence = require('../services/OrderPersistence');
const OrderNotification = require('../services/OrderNotification');

class OrderProcessor {
  constructor() {
    this.calculator = new OrderCalculator();
    this.persistence = new OrderPersistence();
    this.notification = new OrderNotification();
  }

  process(data) {
    const total = this.calculator.calculateTotal(data.items, data.coupon);
    
    this.persistence.save({ ...data, total });
    this.notification.sendEmail(data.email, { total });
    
    return { status: "Ok", total };
  }
}

module.exports = OrderProcessor;