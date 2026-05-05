class OrderNotification {
  sendEmail(email, orderDetails) {
    console.log("Enviando e-mail para " + email);
    // Lógica de notificação aqui (ex: enviar e-mail)
    // Por exemplo, usando nodemailer:
    // const nodemailer = require('nodemailer');
    // const transporter = nodemailer.createTransporter({ ... });
    // transporter.sendMail({ to: email, subject: 'Pedido processado', text: `Total: ${orderDetails.total}` });
  }
}

module.exports = OrderNotification;