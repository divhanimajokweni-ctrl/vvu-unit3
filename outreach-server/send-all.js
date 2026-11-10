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
    pass: process.env.RESEND_API_KEY,
  },
});

app.post('/api/send', async (req, res) => {
  const { to, subject, body } = req.body;
  try {
    const info = await transporter.sendMail({
      from: 'VVU Outreach <onboarding@resend.dev>',
      to,
      subject,
      text: body,
      html: `<p>${body.replace(/\n/g, '<br>')}</p>`,
    });
    console.log(`SENT to ${to}: ${info.messageId}`);
    res.json({ success: true, messageId: info.messageId });
  } catch (err) {
    console.error(`FAILED to ${to}: ${err.message}`);
    res.status(500).json({ success: false, error: err.message });
  }
});

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', resendConfigured: !!process.env.RESEND_API_KEY && process.env.RESEND_API_KEY !== 'placeholder' });
});

const prospects = [
  { name: 'BMW Group (Rosslyn Plant)', subject: 'VVU Pilot Results — BMW Group (Rosslyn Plant)' },
  { name: 'E-commerce SA (Generic)', subject: 'VVU Pilot Results — E-commerce SA (Generic)' },
  { name: 'Enterprise Corp (Generic)', subject: 'VVU Pilot Results — Enterprise Corp (Generic)' },
  { name: 'Garmin Uncle (Pilot)', subject: 'VVU Pilot Results — Garmin Uncle (Pilot)' },
  { name: 'Isuzu South Africa', subject: 'VVU Pilot Results — Isuzu South Africa' },
  { name: 'Volkswagen South Africa', subject: 'VVU Pilot Results — Volkswagen South Africa' },
  { name: 'Acme Industrial', subject: 'VVU Pilot Results — Acme Industrial' },
];

const to = 'divhanimajokweni@gmail.com';

async function sendAll() {
  for (let i = 0; i < prospects.length; i++) {
    const p = prospects[i];
    const body = `Dear ${p.name} Team,\n\nWe have completed a simulation of your reported operational metrics against the VVU Trust OS architecture.\n\nFramework: VVU Trust OS targeted validation\nRelease: B.01\nMetrics analyzed: asset_uptime_pct, throughput_units_hr, energy_kwh, defect_rate_pct\nInference: Bayesian circuit-breaker scored, fail-closed\n\nYour tailored validation package is attached.\n\nBest regards,\nVVU Team`;
    try {
      const info = await transporter.sendMail({
        from: 'VVU Outreach <onboarding@resend.dev>',
        to,
        subject: p.subject,
        text: body,
        html: `<p>${body.replace(/\n/g, '<br>')}</p>`,
      });
      console.log(`✅ Sent (${i + 1}/7) to ${p.name}: ${info.messageId}`);
    } catch (err) {
      console.log(`❌ Failed (${i + 1}/7) to ${p.name}: ${err.message}`);
    }
    if (i < prospects.length - 1) {
      await new Promise(r => setTimeout(r, 5000));
    }
  }
  console.log('\n=== ALL 7 EMAILS PROCESSED ===');
  process.exit(0);
}

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Outreach server listening on port ${PORT}`);
  console.log(`Resend configured: ${!!process.env.RESEND_API_KEY && process.env.RESEND_API_KEY !== 'placeholder'}`);
  sendAll();
});
