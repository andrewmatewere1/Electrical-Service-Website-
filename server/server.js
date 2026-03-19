require('dotenv').config();
const express = require('express');
const bodyParser = require('body-parser');
const nodemailer = require('nodemailer');
const path = require('path');

const PORT = process.env.PORT || 3000;
const app = express();

app.use(bodyParser.json());

// Serve static frontend
app.use('/', express.static(path.join(__dirname, '..')));

app.post('/api/request', async (req, res) => {
  const { name, phone, service, details } = req.body || {};
  if (!name || !phone) return res.status(400).json({ error: 'Name and phone are required.' });

  // Create transporter
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT) || 587,
    secure: false,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS
    }
  });

  const toEmail = process.env.TO_EMAIL || process.env.SMTP_USER;

  const subject = `Service request from ${name} — ${service}`;
  const body = `Name: ${name}\nPhone: ${phone}\nService: ${service}\nDetails: ${details || '-'}\nLocation: Blantyre/Machinjiri`;

  try {
    await transporter.sendMail({
      from: process.env.SMTP_USER,
      to: toEmail,
      subject,
      text: body
    });
    res.json({ message: 'Request sent — we will contact you shortly.' });
  } catch (err) {
    console.error('mail error', err);
    res.status(500).json({ error: 'Failed to send email. Check server logs and SMTP settings.' });
  }
});

app.listen(PORT, ()=> console.log(`Server running on http://localhost:${PORT}`));
