const path = require('path');
const express = require('express');
const cors = require('cors');
const nodemailer = require('nodemailer');
const dotenv = require('dotenv');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;
const EMAIL_TO = process.env.EMAIL_TO || 'okotsimonpeter05@gmail.com';
const EMAIL_USER = process.env.EMAIL_USER;
const EMAIL_PASS = process.env.EMAIL_PASS;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname)));

if (!EMAIL_USER || !EMAIL_PASS) {
  console.warn('Warning: EMAIL_USER or EMAIL_PASS is not configured. The contact form email handler will not work until you set these in .env.');
}

const mailTransport = nodemailer.createTransport({
  host: process.env.EMAIL_HOST || 'smtp.gmail.com',
  port: Number(process.env.EMAIL_PORT) || 465,
  secure: process.env.EMAIL_SECURE !== 'false',
  auth: {
    user: EMAIL_USER,
    pass: EMAIL_PASS,
  },
});

mailTransport.verify((error, success) => {
  if (error) {
    console.warn('Warning: Mail transporter verification failed:', error.message);
  } else {
    console.log('Mail transporter verified. Ready to send email messages.');
  }
});

app.post('/send-message', async (req, res) => {
  const { name, email, phone, interest, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ success: false, error: 'Name, email, and message are required.' });
  }

  if (!EMAIL_USER || !EMAIL_PASS) {
    return res.status(500).json({ success: false, error: 'Email credentials are not configured. Copy .env.example to .env and set EMAIL_USER and EMAIL_PASS.' });
  }

  const mailOptions = {
    from: process.env.EMAIL_FROM || process.env.EMAIL_USER,
    to: EMAIL_TO,
    subject: `New contact message from ${name}`,
    text: `You have received a new message from your website contact form.

Name: ${name}
Email: ${email}
Phone: ${phone || 'Not provided'}
Interest: ${interest || 'Not specified'}

Message:
${message}
`,
    html: `
      <h2>New Website Contact Message</h2>
      <p><strong>Name:</strong> ${name}</p>
      <p><strong>Email:</strong> ${email}</p>
      <p><strong>Phone:</strong> ${phone || 'Not provided'}</p>
      <p><strong>Interest:</strong> ${interest || 'Not specified'}</p>
      <p><strong>Message:</strong></p>
      <p>${message.replace(/\n/g, '<br>')}</p>
    `,
  };

  try {
    await mailTransport.sendMail(mailOptions);
    return res.json({ success: true });
  } catch (error) {
    console.error('Error sending email:', error);
    return res.status(500).json({ success: false, error: error.message || 'Failed to send email.' });
  }
});

app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});
