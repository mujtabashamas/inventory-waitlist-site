import { Resend } from 'resend';

class EmailService {
  constructor() {
    this.resend = new Resend(process.env.RESEND_API_KEY);
  }

  async sendWaitlistWelcomeEmail(email) {
    try {
      const { data, error } = await this.resend.emails.send({
        from: process.env.EMAIL_FROM || 'INVENTORY <noreply@example.com>',
        to: [email],
        subject: 'Welcome to INVENTORY Waitlist! 🎉',
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background-color: #f8f9fa; padding: 20px;">
              <div style="background: linear-gradient(135deg, #1E3A5F 0%, #2C4A7A 50%, #008C8C 100%); padding: 30px; border-radius: 15px; text-align: center; margin-bottom: 20px;">
                <div style="display: flex; align-items: center; justify-content: center; gap: 16px; height: 112px;">
                  <div style="height: 80px; width: 80px; background-color: #F7C948; border-radius: 12px; display: flex; align-items: center; justify-content: center; box-shadow: 0 4px 6px rgba(0,0,0,0.1); border: 4px solid #fff;">
                    <img
                      alt="INVENTORY Logo"
                      loading="lazy"
                      width="48"
                      height="48"
                      style="height: 48px; width: 48px; object-fit: contain;"
                      src="/logo.webp"
                    />
                  </div>
                  <h1 style="color: white; font-size: 36px; margin: 0; font-weight: bold;">
                    INVENTORY
                  </h1>
                </div>
              </div>
              <p style="color: #E0F7F7; margin: 10px 0 0 0; font-size: 14px; letter-spacing: 1px;">Simple Indirect Inventory Management Software</p>
            </div>
            
            <div style="background-color: white; padding: 30px; border-radius: 15px; box-shadow: 0 4px 6px rgba(0,0,0,0.1);">
              <h2 style="color: #1E3A5F; font-size: 24px; margin-bottom: 20px;">Welcome to the Future of Inventory Management!</h2>
              
              <p style="color: #333; font-size: 16px; line-height: 1.6; margin-bottom: 20px;">
                Thank you for joining our waitlist! You're now part of an exclusive group that will get early access to INVENTORY.
              </p>
              
              <div style="background-color: #F7F9FC; padding: 20px; border-radius: 10px; margin: 20px 0; border-left: 4px solid #008C8C;">
                <h3 style="color: #1E3A5F; margin: 0 0 15px 0; font-size: 18px;">What's Coming:</h3>
                <ul style="color: #333; margin: 0; padding-left: 20px;">
                  <li style="margin-bottom: 8px;">📦 <strong>Smart Tracking</strong> - Real-time inventory visibility</li>
                  <li style="margin-bottom: 8px;">⚡ <strong>Optimization</strong> - Automated purchase order management</li>
                  <li style="margin-bottom: 8px;">🔒 <strong>Control</strong> - Advanced analytics and reporting</li>
                </ul>
              </div>
              
              <p style="color: #333; font-size: 16px; line-height: 1.6; margin-bottom: 20px;">
                We'll keep you updated on our progress and notify you as soon as INVENTORY is ready for early access.
              </p>
            
              
              <p style="color: #666; font-size: 14px; text-align: center; margin-top: 30px; border-top: 1px solid #E6E6E6; padding-top: 20px;">
                Best regards,<br>
                <strong>The INVENTORY Team</strong>
              </p>
            </div>
            
            <div style="text-align: center; margin-top: 20px;">
              <p style="color: #666; font-size: 12px;">
                This email was sent because you joined our waitlist at example.com
              </p>
            </div>
          </div>
        `,
        text: `
          Welcome to INVENTORY Waitlist!
          
          Thank you for joining our waitlist! You're now part of an exclusive group that will get early access to INVENTORY - Simple Indirect Inventory Management Software.
          
          What's Coming:
          📦 Smart Tracking - Real-time inventory visibility
          ⚡ Optimization - Automated purchase order management  
          🔒 Control - Advanced analytics and reporting
          
          We'll keep you updated on our progress and notify you as soon as INVENTORY is ready for early access.
          
          Best regards,
          The INVENTORY Team
          
          This email was sent because you joined our waitlist at example.com
        `
      });

      if (error) {
        console.error('Resend API error:', error);
        return { success: false, error: error.message };
      }

      return { success: true, data };
    } catch (error) {
      console.error('Email sending failed:', error);
      return { success: false, error: error.message };
    }
  }
}

export default new EmailService();