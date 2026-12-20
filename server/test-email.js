import transporter from './config/mailer.js';

async function testEmail() {
  try {
    await transporter.verify();

    console.log('Gmail connection successful!');

    const info = await transporter.sendMail({
      from: `"MelodyHub" <${process.env.EMAIL_USER}>`,
      to: process.env.EMAIL_TO,
      subject: 'MelodyHub Test Email',
      text: 'Congratulations! Your MelodyHub email system is working successfully.'
    });

    console.log('Email sent successfully!');
    console.log('Message ID:', info.messageId);

  } catch (error) {
    console.error('Email failed:', error.message);
  }
}

testEmail();