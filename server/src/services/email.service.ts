import nodemailer from 'nodemailer';
import { config } from '../config';

// Email configuration interface
export interface EmailConfig {
  host: string;
  port: number;
  secure: boolean;
  auth: {
    user: string;
    pass: string;
  };
}

// Email content interface
export interface EmailOptions {
  from?: string;
  to: string | string[];
  subject: string;
  text?: string;
  html?: string;
}

export class EmailService {
  private transporter: nodemailer.Transporter;

  constructor(emailConfig: EmailConfig) {
    this.transporter = nodemailer.createTransport(emailConfig);
  }

  /**
   * Send an email
   * @param options Email options (to, subject, text, html)
   * @returns Promise resolving to the send result
   */
  async sendEmail(options: EmailOptions): Promise<nodemailer.SentMessageInfo> {
    // Set default from address if not provided
    const emailOptions = {
      ...options,
      from: options.from || config.email.defaultFrom || 'noreply@example.com',
    };

    try {
      const result = await this.transporter.sendMail(emailOptions);
      return result;
    } catch (error) {
      console.error('Error sending email:', error);
      throw error;
    }
  }

  /**
   * Send a welcome email to a new user
   * @param email User's email
   * @param name User's name
   */
  async sendWelcomeEmail(email: string, name: string): Promise<void> {
    const subject = 'Welcome to our platform!';
    const text = `Hello ${name},\n\nWelcome to our platform! We're excited to have you onboard.\n\nRegards,\nThe Team`;
    const html = `
      <h1>Welcome to our platform!</h1>
      <p>Hello ${name},</p>
      <p>Welcome to our platform! We're excited to have you onboard.</p>
      <p>Regards,<br>The Team</p>
    `;

    await this.sendEmail({ to: email, subject, text, html });
  }

  /**
   * Send a password reset email
   * @param email User's email
   * @param resetToken Reset token
   * @param resetUrl URL for password reset
   */
  async sendPasswordResetEmail(
    email: string,
    resetToken: string,
    resetUrl: string,
  ): Promise<void> {
    const subject = 'Password Reset Request';
    const text = `You requested a password reset. Please use the following link to reset your password: ${resetUrl}?token=${resetToken}\n\nIf you didn't request this, please ignore this email.`;
    const html = `
      <h1>Password Reset</h1>
      <p>You requested a password reset.</p>
      <p>Please click the link below to reset your password:</p>
      <a href="${resetUrl}?token=${resetToken}">Reset Password</a>
      <p>If you didn't request this, please ignore this email.</p>
    `;

    await this.sendEmail({ to: email, subject, text, html });
  }
}

// Create and export a singleton instance of EmailService
export const emailService = new EmailService({
  host: config.email?.host || 'smtp.example.com',
  port: config.email?.port || 587,
  secure: config.email?.secure || false, // true for 465, false for other ports
  auth: {
    user: config.email?.user || 'user@example.com',
    pass: config.email?.password || 'password',
  },
});
