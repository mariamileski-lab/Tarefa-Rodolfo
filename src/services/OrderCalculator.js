class OrderCalculator {
  calculateTotal(items, coupon) {
    let total = 0;
    items.forEach(item => {
      total += item.price * item.qnt;
    });

    if (coupon === 'PROMO10') {
      total *= 0.9;
    }

    return total;
  }
}

module.exports = OrderCalculator;