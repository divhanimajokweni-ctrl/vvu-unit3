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

const fs = require('fs');
const contacts = JSON.parse(fs.readFileSync('users.json', 'utf8'));

const to = 'divhanimajokweni@gmail.com';

async function sendAll() {
  for (let i = 0; i < contacts.length; i++) {
    const c = contacts[i];
    const body = `Dear ${c.name} Team,\n\nI hope this finds you well.\n\nI'm reaching out from Venture Vision Ubuntu (VVU). We help companies like ${c.company} improve operational reliability through our fail-closed digital twin architecture — visible failure rendering, WORM ledger, and Bayesian circuit breakers that prevent silent failures.\n\nGiven your role as ${c.title}, I thought you'd be the right person to connect with.\n\nWould you be open to a 15-minute call to explore how VVU could support ${c.company}'s operations?\n\nBest regards,\nVVU Outreach\nventurevisionubuntu.co.za`;
    try {
      const info = await transporter.sendMail({
        from: 'VVU Outreach <onboarding@resend.dev>',
        to,
        subject: `VVU Pilot — ${c.company} (${c.name})`,
        text: body,
        html: `<p>${body.replace(/\n/g, '<br>')}</p>`,
      });
      console.log(`✅ Sent (${i + 1}/${contacts.length}) to ${c.company} — ${c.name}: ${info.messageId}`);
    } catch (err) {
      console.log(`❌ Failed (${i + 1}/${contacts.length}) to ${c.company} — ${c.name}: ${err.message}`);
    }
    if (i < contacts.length - 1) {
      await new Promise(r => setTimeout(r, 5000));
    }
  }
  console.log('\n=== ALL EMAILS PROCESSED ===');
  process.exit(0);
}

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Outreach server listening on port ${PORT}`);
  console.log(`Resend configured: ${!!process.env.RESEND_API_KEY && process.env.RESEND_API_KEY !== 'placeholder'}`);
  sendAll();
});
