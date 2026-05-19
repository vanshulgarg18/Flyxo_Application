const nodemailer = require('nodemailer');

const sendTicketEmail = async (to, booking) => {
  try {
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: 'vanshulgarg955@gmail.com',
        pass: 'exfajqohrlcylccc'
      }
    });

    await transporter.sendMail({
      from: 'vanshulgarg955@gmail.com',
      to,
      subject: 'Movie Ticket Confirmation',
      html: `
        <h2>Booking Confirmed 🎟️</h2>

        <p><strong>Booking Ref:</strong> ${booking.bookingReference}</p>

        <p><strong>Movie:</strong> ${booking.show.movie.title}</p>

        <p><strong>Total:</strong> ₹${booking.totalAmount}</p>

        <p>Enjoy your movie!</p>
      `
    });

    console.log('Email sent successfully');
  } catch (error) {
    console.error(error);
  }
};

module.exports = sendTicketEmail;