import express from 'express';
import { rateLimit } from 'express-rate-limit';
import transporter from '../config/mailer.js';

const router = express.Router();

// Prevent excessive form submissions
const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  message: {
    success: false,
    message: 'Too many messages. Please try again later.'
  }
});

router.post('/', contactLimiter, async (req, res) => {
  const { fullName, email, subject, message } = req.body ?? {};

  // Validate required fields
  const fields = [fullName, email, subject, message];

  if (fields.some(field =>
    typeof field !== 'string' || !field.trim()
  )) {
    return res.status(400).json({
      success: false,
      message: 'Please complete all required fields.'
    });
  }

  // Validate email address
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailPattern.test(email)) {
    return res.status(400).json({
      success: false,
      message: 'Please enter a valid email address.'
    });
  }

  // Validate field lengths
  if (
    fullName.length > 100 ||
    email.length > 254 ||
    subject.length > 100 ||
    message.length > 5000
  ) {
    return res.status(400).json({
      success: false,
      message: 'One or more fields are too long.'
    });
  }

  try {
    await transporter.sendMail({
      from: `"MelodyHub" <${process.env.EMAIL_USER}>`,
      to: process.env.EMAIL_TO,
      replyTo: email,
      subject: 'New MelodyHub Contact Message',

      text: `
New message from MelodyHub

Name: ${fullName}
Email: ${email}
Subject: ${subject}

Message:
${message}
      `
    });

    return res.status(200).json({
      success: true,
      message: 'Your message has been sent successfully!'
    });

  } catch (error) {
    console.error('Contact email failed:', error.message);

    return res.status(500).json({
      success: false,
      message: 'Unable to send your message. Please try again.'
    });
  }
});

export default router;