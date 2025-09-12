import { Resend } from "resend";

class EmailService {
  constructor() {
    this.resend = new Resend(process.env.RESEND_API_KEY);
  }

  async sendWaitlistWelcomeEmail(email) {
    try {
      const { data, error } = await this.resend.emails.send({
        from: process.env.EMAIL_FROM || "INVENTORY <noreply@example.com>",
        to: [email],
        subject: "Welcome to INVENTORY Waitlist! 🎉",
        html: `
          <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 600px; margin: 0 auto; background-color: #f8fafc; padding: 0;">
            <!-- Header Card -->
            <div style="background: linear-gradient(135deg, #1e40af 0%, #3b82f6 50%, #06b6d4 100%); padding: 40px 30px; text-align: center; border-radius: 0;">
              <div style="background-color: white; border-radius: 16px; padding: 30px; margin: 0 auto; max-width: 400px; box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);">
                <div style="display: flex; align-items: center; justify-content: center; margin-bottom: 20px;">
                  <div style="width: 60px; height: 60px; background: linear-gradient(135deg, #1e40af, #3b82f6); border-radius: 12px; display: flex; align-items: center; justify-content: center; margin-right: 16px;">
                    <div style="color: white; font-size: 24px; font-weight: bold;">S</div>
                  </div>
                  <div>
                    <h1 style="color: #1e40af; font-size: 32px; margin: 0; font-weight: 700; letter-spacing: -0.5px;">INVENTORY</h1>
                    <p style="color: #64748b; font-size: 14px; margin: 4px 0 0 0; font-weight: 500;">Simple Indirect Inventory Management Software</p>
                  </div>
                </div>
              </div>
            </div>
            
            <!-- Main Content Card -->
            <div style="background-color: white; margin: 20px; padding: 40px; border-radius: 16px; box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);">
              <h2 style="color: #1e40af; font-size: 28px; margin-bottom: 24px; font-weight: 700; text-align: center;">Welcome to the Future of Inventory Management!</h2>
              
              <p style="color: #374151; font-size: 16px; line-height: 1.7; margin-bottom: 32px; text-align: center;">
                Thank you for joining our waitlist! You're now part of an exclusive group that will get early access to INVENTORY.
              </p>
              
              <div style="background: linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%); padding: 24px; border-radius: 12px; margin: 32px 0; border: 1px solid #e2e8f0;">
                <h3 style="color: #1e40af; margin: 0 0 20px 0; font-size: 20px; font-weight: 600; text-align: center;">What's Coming</h3>
                <div style="display: flex; flex-direction: column; gap: 16px;">
                  <div style="display: flex; align-items: center; padding: 12px; background-color: white; border-radius: 8px; box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);">
                    <div style="width: 40px; height: 40px; background: linear-gradient(135deg, #3b82f6, #1e40af); border-radius: 8px; display: flex; align-items: center; justify-content: center; margin-right: 16px;">
                      <span style="color: white; font-size: 18px;">📦</span>
                    </div>
                    <div>
                      <div style="color: #1e40af; font-weight: 600; font-size: 16px; margin-bottom: 4px;">Smart Tracking</div>
                      <div style="color: #64748b; font-size: 14px;">Real-time inventory visibility</div>
                    </div>
                  </div>
                  <div style="display: flex; align-items: center; padding: 12px; background-color: white; border-radius: 8px; box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);">
                    <div style="width: 40px; height: 40px; background: linear-gradient(135deg, #06b6d4, #0891b2); border-radius: 8px; display: flex; align-items: center; justify-content: center; margin-right: 16px;">
                      <span style="color: white; font-size: 18px;">⚡</span>
                    </div>
                    <div>
                      <div style="color: #1e40af; font-weight: 600; font-size: 16px; margin-bottom: 4px;">Optimization</div>
                      <div style="color: #64748b; font-size: 14px;">Automated purchase order management</div>
                    </div>
                  </div>
                  <div style="display: flex; align-items: center; padding: 12px; background-color: white; border-radius: 8px; box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);">
                    <div style="width: 40px; height: 40px; background: linear-gradient(135deg, #8b5cf6, #7c3aed); border-radius: 8px; display: flex; align-items: center; justify-content: center; margin-right: 16px;">
                      <span style="color: white; font-size: 18px;">🔒</span>
                    </div>
                    <div>
                      <div style="color: #1e40af; font-weight: 600; font-size: 16px; margin-bottom: 4px;">Control</div>
                      <div style="color: #64748b; font-size: 14px;">Advanced analytics and reporting</div>
                    </div>
                  </div>
                </div>
              </div>
              
              <p style="color: #374151; font-size: 16px; line-height: 1.7; margin-bottom: 32px; text-align: center;">
                We'll keep you updated on our progress and notify you as soon as INVENTORY is ready for early access.
              </p>
              
              <div style="text-align: center; margin-top: 40px; padding-top: 24px; border-top: 1px solid #e5e7eb;">
                <p style="color: #6b7280; font-size: 14px; margin: 0;">
                  Best regards,<br>
                  <strong style="color: #1e40af;">The INVENTORY Team</strong>
                </p>
              </div>
            </div>
            
            <!-- Footer -->
            <div style="text-align: center; margin: 20px; padding: 20px;">
              <p style="color: #9ca3af; font-size: 12px; margin: 0;">
                This email was sent because you joined our waitlist at example.com
              </p>
            </div>
          </div>
        `,
      });

      if (error) {
        console.error("Resend API error:", error);
        return { success: false, error: error.message };
      }

      return { success: true, data };
    } catch (error) {
      console.error("Email sending failed:", error);
      return { success: false, error: error.message };
    }
  }
}

export default new EmailService();
