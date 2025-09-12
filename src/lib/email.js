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
        html: this.getWelcomeEmailTemplate(),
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

  async sendWaitlistNotificationEmail(adminEmail, waitlistData) {
    try {
      const { data, error } = await this.resend.emails.send({
        from: process.env.EMAIL_FROM || "INVENTORY <noreply@example.com>",
        to: [adminEmail],
        subject: "New Waitlist Entry - INVENTORY",
        html: this.getNotificationEmailTemplate(waitlistData),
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

  getWelcomeEmailTemplate() {
    return `
      <!DOCTYPE html>
      <html lang="en">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Welcome to INVENTORY Waitlist</title>
      </head>
      <body style="margin: 0; padding: 0; background-color: #f8fafc; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;">
        <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="background-color: #f8fafc;">
          <tr>
            <td align="center" style="padding: 40px 20px;">
              <!-- Main Container -->
              <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="max-width: 600px; background-color: #ffffff; border-radius: 16px; box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04); overflow: hidden;">
                
                <!-- Header Section -->
                <tr>
                  <td style="background: linear-gradient(135deg, #1e40af 0%, #3b82f6 50%, #06b6d4 100%); padding: 0;">
                    <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
                      <tr>
                        <td align="center" style="padding: 60px 40px 40px;">
                          <!-- Logo and Brand -->
                          <table role="presentation" cellspacing="0" cellpadding="0" border="0">
                            <tr>
                              <td align="center">
                                <div style="display: inline-flex; align-items: center; background-color: rgba(255, 255, 255, 0.15); backdrop-filter: blur(10px); border-radius: 20px; padding: 20px 30px; margin-bottom: 30px;">
                                  <div style="width: 50px; height: 50px; background: linear-gradient(135deg, #ffffff, #f1f5f9); border-radius: 12px; display: flex; align-items: center; justify-content: center; margin-right: 16px; box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);">
                                    <span style="color: #1e40af; font-size: 24px; font-weight: 800;">S</span>
                                  </div>
                                  <div>
                                    <h1 style="color: #ffffff; font-size: 36px; margin: 0; font-weight: 800; letter-spacing: -1px;">INVENTORY</h1>
                                    <p style="color: rgba(255, 255, 255, 0.9); font-size: 14px; margin: 4px 0 0 0; font-weight: 500;">Simple Indirect Inventory Management Software</p>
                                  </div>
                                </div>
                                
                                <!-- Welcome Message -->
                                <h2 style="color: #ffffff; font-size: 32px; margin: 0 0 16px 0; font-weight: 700; text-align: center; line-height: 1.2;">
                                  Welcome to the Future! 🚀
                                </h2>
                                <p style="color: rgba(255, 255, 255, 0.9); font-size: 18px; margin: 0; text-align: center; line-height: 1.5;">
                                  You're now part of an exclusive group that will get early access to INVENTORY
                                </p>
                              </td>
                            </tr>
                          </table>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>

                <!-- Main Content -->
                <tr>
                  <td style="padding: 0;">
                    <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
                      <tr>
                        <td style="padding: 50px 40px 40px;">
                          
                          <!-- Thank You Message -->
                          <div style="text-align: center; margin-bottom: 40px;">
                            <p style="color: #374151; font-size: 18px; line-height: 1.7; margin: 0 0 24px 0;">
                              Thank you for joining our waitlist! We're excited to have you on this journey as we revolutionize inventory management.
                            </p>
                          </div>

                          <!-- Features Section -->
                          <div style="background: linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%); border-radius: 16px; padding: 32px; margin: 40px 0; border: 1px solid #e2e8f0;">
                            <h3 style="color: #1e40af; margin: 0 0 28px 0; font-size: 24px; font-weight: 700; text-align: center;">What's Coming</h3>
                            
                            <!-- Feature 1 -->
                            <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="margin-bottom: 20px;">
                              <tr>
                                <td style="width: 60px; vertical-align: top; padding-right: 16px;">
                                  <div style="width: 50px; height: 50px; background: linear-gradient(135deg, #3b82f6, #1e40af); border-radius: 12px; display: flex; align-items: center; justify-content: center;">
                                    <span style="color: white; font-size: 20px;">📦</span>
                                  </div>
                                </td>
                                <td style="vertical-align: top;">
                                  <h4 style="color: #1e40af; margin: 0 0 8px 0; font-size: 18px; font-weight: 600;">Smart Inventory Tracking</h4>
                                  <p style="color: #64748b; font-size: 15px; margin: 0; line-height: 1.5;">Real-time visibility into your inventory with intelligent tracking and automated alerts.</p>
                                </td>
                              </tr>
                            </table>

                            <!-- Feature 2 -->
                            <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="margin-bottom: 20px;">
                              <tr>
                                <td style="width: 60px; vertical-align: top; padding-right: 16px;">
                                  <div style="width: 50px; height: 50px; background: linear-gradient(135deg, #06b6d4, #0891b2); border-radius: 12px; display: flex; align-items: center; justify-content: center;">
                                    <span style="color: white; font-size: 20px;">⚡</span>
                                  </div>
                                </td>
                                <td style="vertical-align: top;">
                                  <h4 style="color: #1e40af; margin: 0 0 8px 0; font-size: 18px; font-weight: 600;">Automated Optimization</h4>
                                  <p style="color: #64748b; font-size: 15px; margin: 0; line-height: 1.5;">AI-powered purchase order management and demand forecasting to optimize your operations.</p>
                                </td>
                              </tr>
                            </table>

                            <!-- Feature 3 -->
                            <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
                              <tr>
                                <td style="width: 60px; vertical-align: top; padding-right: 16px;">
                                  <div style="width: 50px; height: 50px; background: linear-gradient(135deg, #8b5cf6, #7c3aed); border-radius: 12px; display: flex; align-items: center; justify-content: center;">
                                    <span style="color: white; font-size: 20px;">📊</span>
                                  </div>
                                </td>
                                <td style="vertical-align: top;">
                                  <h4 style="color: #1e40af; margin: 0 0 8px 0; font-size: 18px; font-weight: 600;">Advanced Analytics</h4>
                                  <p style="color: #64748b; font-size: 15px; margin: 0; line-height: 1.5;">Comprehensive reporting and insights to make data-driven decisions for your business.</p>
                                </td>
                              </tr>
                            </table>
                          </div>

                          <!-- Next Steps -->
                          <div style="background-color: #fef3c7; border: 1px solid #f59e0b; border-radius: 12px; padding: 24px; margin: 32px 0; text-align: center;">
                            <h4 style="color: #92400e; margin: 0 0 12px 0; font-size: 18px; font-weight: 600;">What Happens Next?</h4>
                            <p style="color: #92400e; font-size: 15px; margin: 0; line-height: 1.5;">
                              We'll keep you updated on our progress and notify you as soon as INVENTORY is ready for early access. 
                              You'll be among the first to experience the future of inventory management!
                            </p>
                          </div>

                          <!-- CTA Button -->
                          <div style="text-align: center; margin: 40px 0;">
                            <a href="https://example.com" style="display: inline-block; background: linear-gradient(135deg, #1e40af, #3b82f6); color: #ffffff; text-decoration: none; padding: 16px 32px; border-radius: 12px; font-weight: 600; font-size: 16px; box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);">
                              Visit Our Website
                            </a>
                          </div>

                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>

                <!-- Footer -->
                <tr>
                  <td style="background-color: #f8fafc; padding: 30px 40px; border-top: 1px solid #e5e7eb;">
                    <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
                      <tr>
                        <td align="center">
                          <p style="color: #6b7280; font-size: 14px; margin: 0 0 16px 0;">
                            Best regards,<br>
                            <strong style="color: #1e40af;">The INVENTORY Team</strong>
                          </p>
                          <p style="color: #9ca3af; font-size: 12px; margin: 0;">
                            This email was sent because you joined our waitlist at example.com
                          </p>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>

              </table>
            </td>
          </tr>
        </table>
      </body>
      </html>
    `;
  }

  getNotificationEmailTemplate(waitlistData) {
    return `
      <!DOCTYPE html>
      <html lang="en">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>New Waitlist Entry - INVENTORY</title>
      </head>
      <body style="margin: 0; padding: 0; background-color: #f8fafc; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;">
        <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="background-color: #f8fafc;">
          <tr>
            <td align="center" style="padding: 40px 20px;">
              <!-- Main Container -->
              <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="max-width: 600px; background-color: #ffffff; border-radius: 16px; box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04); overflow: hidden;">
                
                <!-- Header Section -->
                <tr>
                  <td style="background: linear-gradient(135deg, #059669 0%, #10b981 50%, #34d399 100%); padding: 0;">
                    <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
                      <tr>
                        <td align="center" style="padding: 40px;">
                          <div style="display: inline-flex; align-items: center; background-color: rgba(255, 255, 255, 0.15); backdrop-filter: blur(10px); border-radius: 16px; padding: 16px 24px; margin-bottom: 20px;">
                            <div style="width: 40px; height: 40px; background: linear-gradient(135deg, #ffffff, #f0fdf4); border-radius: 10px; display: flex; align-items: center; justify-content: center; margin-right: 12px; box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);">
                              <span style="color: #059669; font-size: 20px; font-weight: 800;">S</span>
                            </div>
                            <div>
                              <h1 style="color: #ffffff; font-size: 28px; margin: 0; font-weight: 800; letter-spacing: -0.5px;">INVENTORY</h1>
                              <p style="color: rgba(255, 255, 255, 0.9); font-size: 12px; margin: 2px 0 0 0; font-weight: 500;">Admin Notification</p>
                            </div>
                          </div>
                          
                          <h2 style="color: #ffffff; font-size: 28px; margin: 0; font-weight: 700; text-align: center;">
                            New Waitlist Entry! 🎉
                          </h2>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>

                <!-- Main Content -->
                <tr>
                  <td style="padding: 0;">
                    <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
                      <tr>
                        <td style="padding: 40px;">
                          
                          <!-- Entry Details -->
                          <div style="background: linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%); border: 1px solid #0ea5e9; border-radius: 12px; padding: 24px; margin-bottom: 24px;">
                            <h3 style="color: #0c4a6e; margin: 0 0 20px 0; font-size: 20px; font-weight: 600; text-align: center;">Entry Details</h3>
                            
                            <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
                              <tr>
                                <td style="padding: 8px 0; border-bottom: 1px solid #bae6fd;">
                                  <strong style="color: #0c4a6e; font-size: 14px;">Email:</strong>
                                  <span style="color: #0369a1; font-size: 14px; margin-left: 8px;">${waitlistData.email || 'N/A'}</span>
                                </td>
                              </tr>
                              <tr>
                                <td style="padding: 8px 0; border-bottom: 1px solid #bae6fd;">
                                  <strong style="color: #0c4a6e; font-size: 14px;">Name:</strong>
                                  <span style="color: #0369a1; font-size: 14px; margin-left: 8px;">${waitlistData.name || 'N/A'}</span>
                                </td>
                              </tr>
                              <tr>
                                <td style="padding: 8px 0; border-bottom: 1px solid #bae6fd;">
                                  <strong style="color: #0c4a6e; font-size: 14px;">Company:</strong>
                                  <span style="color: #0369a1; font-size: 14px; margin-left: 8px;">${waitlistData.company || 'N/A'}</span>
                                </td>
                              </tr>
                              <tr>
                                <td style="padding: 8px 0;">
                                  <strong style="color: #0c4a6e; font-size: 14px;">Timestamp:</strong>
                                  <span style="color: #0369a1; font-size: 14px; margin-left: 8px;">${new Date().toLocaleString()}</span>
                                </td>
                              </tr>
                            </table>
                          </div>

                          <!-- Stats Section -->
                          <div style="background-color: #f8fafc; border-radius: 12px; padding: 24px; margin: 24px 0; text-align: center;">
                            <h4 style="color: #374151; margin: 0 0 16px 0; font-size: 18px; font-weight: 600;">Waitlist Growth</h4>
                            <p style="color: #6b7280; font-size: 14px; margin: 0;">
                              Your waitlist is growing! This new entry brings fresh interest to INVENTORY.
                            </p>
                          </div>

                          <!-- Action Items -->
                          <div style="background: linear-gradient(135deg, #fef3c7 0%, #fde68a 100%); border: 1px solid #f59e0b; border-radius: 12px; padding: 24px; margin: 24px 0;">
                            <h4 style="color: #92400e; margin: 0 0 16px 0; font-size: 18px; font-weight: 600;">Recommended Actions</h4>
                            <ul style="color: #92400e; font-size: 14px; margin: 0; padding-left: 20px;">
                              <li style="margin-bottom: 8px;">Review the new entry details</li>
                              <li style="margin-bottom: 8px;">Consider reaching out for feedback</li>
                              <li style="margin-bottom: 8px;">Update your waitlist analytics</li>
                              <li>Prepare for the next development milestone</li>
                            </ul>
                          </div>

                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>

                <!-- Footer -->
                <tr>
                  <td style="background-color: #f8fafc; padding: 30px; border-top: 1px solid #e5e7eb;">
                    <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
                      <tr>
                        <td align="center">
                          <p style="color: #6b7280; font-size: 14px; margin: 0;">
                            <strong style="color: #374151;">INVENTORY Admin Panel</strong><br>
                            Automated notification system
                          </p>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>

              </table>
            </td>
          </tr>
        </table>
      </body>
      </html>
    `;
  }
}

export default new EmailService();
