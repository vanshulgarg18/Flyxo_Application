const nodemailer = require('nodemailer');

const sendCancelEmail = async (to, booking) => {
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
      subject: 'Booking Cancelled - FLYXO',
      html: `
        <h2>Booking Cancelled ❌</h2>

        <p>Your movie booking has been cancelled successfully.</p>

        <p><strong>Booking Ref:</strong> ${booking.bookingReference}</p>

        <p><strong>Movie:</strong> ${booking.show.movie.title}</p>

        <p><strong>Refund Amount:</strong> ₹${booking.totalAmount}</p>

        <p>We hope to see you again soon.</p>
      `
    });

    console.log('Cancellation email sent');
  } catch (error) {
    console.error(error);
  }
};

module.exports = sendCancelEmail;