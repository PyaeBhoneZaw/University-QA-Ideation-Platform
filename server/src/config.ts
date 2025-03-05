export const config = {
  // Other configuration settings...

  email: {
    host: process.env.SMTP_HOST || 'smtp.example.com',
    port: parseInt(process.env.SMTP_PORT || '587', 10),
    secure: process.env.SMTP_SECURE === 'true',
    user: process.env.SMTP_USER || 'user@example.com',
    password: process.env.SMTP_PASS || 'password',
    defaultFrom: process.env.EMAIL_FROM || 'noreply@example.com',
  },

  // Other configuration settings...
};
