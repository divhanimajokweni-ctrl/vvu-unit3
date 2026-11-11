require('dotenv').config();
const express = require('express');
const cors = require('cors');
const nodemailer = require('nodemailer');

const app = express();
app.use(cors());
app.use(express.json());

const transporter = nodemailer.createTransport({
  host: 'smtp.resend.com',
  port: 587,
  auth: {
    user: 'resend',
    pass: process.env.RESEND_API_KEY || 'placeholder',
  },
});

app.post('/api/send', async (req, res) => {
  const { to, subject, body } = req.body;
  if (!to || !subject || !body) {
    return res.status(400).json({ error: 'Missing to, subject, or body' });
  }
  try {
    const info = await transporter.sendMail({
      from: 'VVU Outreach <onboarding@resend.dev>',
      to,
      subject,
      text: body,
      html: `<p>${body}</p>`,
    });
    console.log(`Email sent to ${to}: ${info.messageId}`);
    res.json({ success: true, messageId: info.messageId });
  } catch (err) {
    console.error(`Failed to send to ${to}:`, err.message);
    res.status(500).json({ success: false, error: err.message });
  }
});

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', resendConfigured: !!process.env.RESEND_API_KEY && process.env.RESEND_API_KEY !== 'placeholder' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Outreach server listening on port ${PORT}`);
});
