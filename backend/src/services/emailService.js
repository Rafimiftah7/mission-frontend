const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.SMTP_USER, // my email
    pass: process.env.SMTP_PASS, // app password
  },
});

const sendVerificationEmail = async (userEmail, token) => {
  // Switch URL
  const BASE_URL =
    process.env.NODE_ENV === "production"
      ? "https://yudzflix-backend.vercel.app"
      : "http://localhost:5000";

  const verificationLink = `${BASE_URL}/api/auth/verify?token=${token}`;

  const mailOptions = {
    from: '"Movie Chill Admin (isee)" <no-reply@MovieChill.com>',
    to: userEmail,
    subject: "Verifikasi Akun dlu yaa 🎬",
    html: `
      <h3>Halo! 👋</h3>
      <p>Klik disini </p>
      <a href="${verificationLink}">Verif gess</a>
    `,
  };

  try {
    await transporter.sendMail(mailOptions);
    console.log("Email sent to: " + userEmail);
    return true;
  } catch (error) {
    console.error("Failed to send email:", error);
    return false;
  }
};

module.exports = { sendVerificationEmail };
