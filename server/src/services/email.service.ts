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
